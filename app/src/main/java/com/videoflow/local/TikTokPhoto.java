package com.videoflow.local;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.ImageDecoder;
import android.media.MediaExtractor;
import android.media.MediaFormat;
import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.TreeSet;
import java.util.function.DoubleConsumer;
import java.util.regex.Pattern;

/** Exports the photos and soundtrack made available on a public TikTok page. */
final class TikTokPhoto {
    private static final List<String> PAGES = List.of("tiktok.com");
    private static final List<String> MEDIA = List.of("tiktokcdn.com", "tiktokcdn-us.com", "tiktokcdn-eu.com", "tiktokcdn.net");
    private static final Pattern PHOTO_PATH = Pattern.compile("/@([A-Za-z0-9_.-]+)/photo/([0-9]{1,24})/?");
    private static final Pattern POST_SCRIPT = Pattern.compile("<script\\b[^>]*\\bid=['\"]__UNIVERSAL_DATA_FOR_REHYDRATION__['\"][^>]*>");
    private static final int PAGE_LIMIT = 8 * 1024 * 1024, MEDIA_LIMIT = 32 * 1024 * 1024;
    private static final int FPS = 30, MAX_HEIGHT = 2160, MAX_WIDTH = 2560;
    private static final Map<String, String> AUDIO_CODECS = Map.of("mp3", "libmp3lame", "m4a", "aac", "ogg", "libvorbis",
            "wav", "pcm_s16le", "flac", "flac", "opus", "libopus");

    private record Slide(List<URI> urls, int height) { }

    record Post(String id, String title, String author, List<Slide> slides, URI music, double duration, URI url) {
        String thumbnail() { return slides.get(0).urls().get(0).toString(); }

        JSONObject analysis(String input) {
            JSONObject info = new JSONObject();
            Store.put(info, "id", id);
            Store.put(info, "title", title);
            Store.put(info, "uploader", author);
            Store.put(info, "duration", duration);
            Store.put(info, "url", input);
            Store.put(info, "webpage_url", url.toString());
            Store.put(info, "source", "TikTok");
            Store.put(info, "thumbnail", thumbnail());
            Store.put(info, "photoCount", slides.size());
            Store.put(info, "hasPhotoAudio", music != null);
            Store.put(info, "tracks", new JSONArray());
            int original = slides.get(0).height();
            TreeSet<Integer> heights = new TreeSet<>(Comparator.reverseOrder());
            if (original > 0) {
                heights.add(Math.min(original, MAX_HEIGHT));
                for (int height : List.of(360, 480, 720, 1080, 1440)) if (height < original) heights.add(height);
            }
            Store.put(info, "heights", new JSONArray(heights));
            return info;
        }
    }

    private TikTokPhoto() { }

    static URI photoPage(String input) {
        URI url = safeUri(input, PAGES);
        if (url == null) return null;
        if (List.of("vm.tiktok.com", "vt.tiktok.com").contains(url.getHost().toLowerCase(Locale.ROOT))
                || url.getPath().startsWith("/t/")) {
            try {
                HttpURLConnection response = open(url, PAGES);
                try { url = response.getURL().toURI(); }
                finally { response.disconnect(); }
            } catch (Exception unavailable) {
                // Let yt-dlp handle an unresolved share link as it did before.
                return null;
            }
        }
        var match = PHOTO_PATH.matcher(url.getPath());
        return match.matches() ? URI.create("https://www.tiktok.com" + match.group().replaceFirst("/$", "")) : null;
    }

    private static URI safeUri(String value, List<String> domains) {
        try {
            URI uri = URI.create(value.startsWith("//") ? "https:" + value : value);
            if (!"https".equalsIgnoreCase(uri.getScheme()) || uri.getUserInfo() != null || uri.getHost() == null
                    || (uri.getPort() != -1 && uri.getPort() != 443)) return null;
            String host = uri.getHost().toLowerCase(Locale.ROOT);
            for (String domain : domains) if (host.equals(domain) || host.endsWith("." + domain)) return uri;
        } catch (IllegalArgumentException ignored) { }
        return null;
    }

    private static HttpURLConnection open(URI url, List<String> domains) throws IOException {
        for (int hop = 0; hop < 6; hop++) {
            HttpURLConnection response = (HttpURLConnection) url.toURL().openConnection();
            response.setInstanceFollowRedirects(false);
            response.setConnectTimeout(12_000);
            response.setReadTimeout(12_000);
            response.setRequestProperty("Referer", "https://www.tiktok.com/");
            // The platform's mobile landing page has a different data layout.
            // Identify the app on requests for the public post document.
            if (domains == PAGES) response.setRequestProperty("User-Agent", "VideoFlowLocal/1.0");
            boolean retained = false;
            try {
                int code = response.getResponseCode();
                if (code >= 200 && code < 300) {
                    retained = true;
                    return response;
                }
                String location = response.getHeaderField("Location");
                if (!List.of(301, 302, 303, 307, 308).contains(code) || location == null) throw new HttpStatus(code);
                url = safeUri(url.resolve(location).toString(), domains);
                if (url == null) throw new IOException("tiktok_photos_unavailable");
            } finally {
                if (!retained) response.disconnect();
            }
        }
        throw new IOException("tiktok_photos_unavailable");
    }

    private static class HttpStatus extends IOException {
        final int code;
        HttpStatus(int code) { this.code = code; }
    }

    static Post inspect(URI photoPage, String jobId) throws Exception {
        var path = PHOTO_PATH.matcher(photoPage.getPath());
        if (!path.matches()) throw new IOException("tiktok_photos_unavailable");
        String handle = path.group(1), id = path.group(2);
        // The public video URL for the same post can include the image metadata
        // when the photo page itself serves only the application shell.
        URI alias = URI.create("https://www.tiktok.com/@" + handle + "/video/" + id);
        for (URI page : List.of(alias, photoPage)) {
            try {
                ByteArrayOutputStream bytes = new ByteArrayOutputStream();
                transfer(page, PAGES, bytes, PAGE_LIMIT, jobId, value -> {});
                Post post = parse(bytes.toString(StandardCharsets.UTF_8.name()), photoPage, handle, id);
                if (post != null) return post;
            } catch (HttpStatus status) {
                if (status.code == 401 || status.code == 403 || status.code == 429) break;
                if (status.code != 404 && status.code != 410) throw new IOException("network_error");
            }
        }
        throw new IOException("tiktok_photos_unavailable");
    }

    private static Post parse(String html, URI url, String handle, String id) throws Exception {
        var script = POST_SCRIPT.matcher(html);
        if (!script.find()) return null;
        int end = html.indexOf("</script>", script.end());
        if (end < 0) return null;
        JSONObject scope = object(new JSONObject(html.substring(script.end(), end)), "__DEFAULT_SCOPE__");
        JSONObject detail = object(scope, scope.has("webapp.video-detail") ? "webapp.video-detail" : "webapp.photo-detail");
        if (detail.optInt("statusCode") != 0) throw new IOException("tiktok_photos_unavailable");
        JSONObject item = object(object(detail, "itemInfo"), "itemStruct");
        if (!id.equals(item.optString("id"))) return null;
        for (String flag : List.of("privateItem", "secret", "forFriend", "isProhibited", "takeDown")) {
            if (item.optBoolean(flag)) throw new IOException("tiktok_photos_unavailable");
        }
        JSONObject photos = object(item, "imagePost");
        JSONArray images = photos.optJSONArray("images");
        if (images == null || images.length() == 0 || images.length() > 100) return null;
        List<Slide> slides = new ArrayList<>();
        for (int i = 0; i < images.length(); i++) {
            JSONObject image = images.getJSONObject(i);
            JSONArray choices = object(image, "imageURL").optJSONArray("urlList");
            List<URI> urls = new ArrayList<>();
            if (choices != null) for (int j = 0; j < choices.length(); j++) {
                URI candidate = safeUri(choices.optString(j), MEDIA);
                if (candidate != null) urls.add(candidate);
            }
            if (urls.isEmpty()) throw new IOException("tiktok_photos_unavailable");
            slides.add(new Slide(urls, image.optInt("imageHeight")));
        }
        JSONObject music = object(item, "music");
        URI soundtrack = safeUri(music.optString("playUrl"), MEDIA);
        double duration = soundtrack == null ? 0 : music.optDouble("duration", 0);
        String title = item.optString("desc").trim();
        if (title.isEmpty()) title = photos.optString("title").trim();
        if (title.isEmpty()) title = "TikTok " + id;
        return new Post(id, limit(title, 240), limit(object(item, "author").optString("nickname", handle), 128),
                slides, soundtrack, Double.isFinite(duration) && duration > 0 ? duration : slides.size() * 3.0, url);
    }

    private static JSONObject object(JSONObject parent, String key) {
        JSONObject item = parent.optJSONObject(key);
        return item == null ? new JSONObject() : item;
    }

    private static String limit(String value, int length) {
        return value.substring(0, value.offsetByCodePoints(0, Math.min(length, value.codePointCount(0, value.length()))));
    }

    private static void transfer(URI url, List<String> domains, OutputStream target, int maximum, String jobId,
                                 DoubleConsumer progress) throws IOException, InterruptedException {
        checkpoint(jobId);
        HttpURLConnection response = open(url, domains);
        try (InputStream input = response.getInputStream()) {
            long expected = response.getContentLengthLong(), received = 0;
            if (expected > maximum) throw new IOException("tiktok_photo_media_error");
            byte[] buffer = new byte[64 * 1024];
            int size;
            while ((size = input.read(buffer)) != -1) {
                checkpoint(jobId);
                received += size;
                if (received > maximum) throw new IOException("tiktok_photo_media_error");
                target.write(buffer, 0, size);
                if (expected > 0) progress.accept(Math.min(1, received / (double) expected));
            }
            if (received == 0 || expected > 0 && received != expected) throw new IOException("tiktok_photo_media_error");
        } finally { response.disconnect(); }
    }

    private static void checkpoint(String jobId) throws InterruptedException {
        if (jobId != null && Engine.isCancelled(jobId)) throw new InterruptedException("cancelled");
    }

    private static void fetch(List<URI> choices, File file, String jobId, DoubleConsumer progress) throws Exception {
        for (URI url : choices) {
            try (OutputStream target = new FileOutputStream(file)) {
                transfer(url, MEDIA, target, MEDIA_LIMIT, jobId, progress);
                return;
            } catch (IOException error) {
                if (String.valueOf(error.getMessage()).toLowerCase(Locale.ROOT).contains("no space left")) throw error;
            }
        }
        throw new IOException("tiktok_photo_media_error");
    }

    static JSONArray download(Context context, JSONObject job, URI page, File work, Engine.Progress progress) throws Exception {
        String jobId = job.getString("id");
        boolean audioOnly = "audio".equals(job.optString("mode"));
        String format = job.optString("format", "mp4");
        if (audioOnly ? !AUDIO_CODECS.containsKey(format) : !"mp4".equals(format)) {
            throw new IllegalArgumentException(audioOnly ? "invalid_format" : "tiktok_photo_mp4");
        }
        Post post = inspect(page, jobId);
        boolean withMusic = !"silent".equals(job.optString("mode")) && post.music() != null;
        if (audioOnly && !withMusic) throw new IOException("tiktok_photo_no_audio");
        File temp = Files.createTempDirectory(work.toPath(), "tiktok-").toFile();
        try {
            File sound = new File(temp, "soundtrack.media");
            double duration = post.duration();
            if (withMusic) {
                fetch(List.of(post.music()), sound, jobId,
                        fraction -> progress.changed((float) (fraction * (audioOnly ? 75 : 25)), "downloading"));
                if (!hasAudio(sound)) throw new IOException("tiktok_photo_no_audio");
                double actual = Engine.mediaDuration(sound);
                if (actual > 0) duration = actual;
            }
            List<String> args = new ArrayList<>(List.of("-n", "-nostdin", "-v", "error"));
            if (!audioOnly) {
                int height = job.optInt("quality", MAX_HEIGHT);
                duration = prepareSlides(post.slides(), temp, jobId, Math.max(2, Math.min(height, MAX_HEIGHT)), duration, progress);
                args.addAll(List.of("-f", "concat", "-safe", "0", "-i", new File(temp, "slides.ffconcat").getAbsolutePath()));
            }
            if (withMusic) args.addAll(List.of("-i", sound.getAbsolutePath()));
            if (audioOnly) {
                args.addAll(List.of("-map", "0:a:0", "-c:a", AUDIO_CODECS.get(format)));
                if (!List.of("wav", "flac").contains(format)) {
                    args.addAll(List.of("-ar", "48000", "-ac", "2", "-b:a", Engine.audioBitrate(job) + "k"));
                }
            } else {
                args.addAll(List.of("-map", "0:v:0", "-r", Integer.toString(FPS)));
                if (withMusic) args.addAll(List.of("-map", "1:a:0"));
                Engine.addEditingMp4Options(args, "keep");
            }
            String name = limit(post.title().replaceAll("[\\p{Cntrl}\\\\/:*?\"<>|]", "_").trim(), 52);
            if (name.isBlank()) name = "TikTok";
            File out = new File(temp, name + " [" + post.id() + "]." + format);
            args.addAll(List.of("-t", String.format(Locale.ROOT, "%.6f", duration), "-progress", "pipe:1", "-nostats", out.getAbsolutePath()));
            progress.changed(80, "processing");
            Engine.runFfmpeg(context, jobId, args, duration,
                    (percent, phase) -> progress.changed(80 + percent * .19f, phase));
            if (!out.isFile() || out.length() == 0) throw new IOException("no_output");
            if (!audioOnly) Engine.verifyEditingMp4(out, !withMusic);
            if (withMusic && (!audioOnly || List.of("mp3", "m4a", "wav").contains(format)) && !hasAudio(out)) {
                throw new IOException("no_output");
            }
            JSONObject published = Engine.publish(context, out, jobId);
            Store.put(published, "duration", duration);
            Store.put(published, "postTitle", post.title());
            Store.put(published, "postThumbnail", post.thumbnail());
            return new JSONArray().put(published);
        } finally {
            File[] files = temp.listFiles();
            if (files != null) for (File file : files) file.delete();
            temp.delete();
        }
    }

    private static boolean hasAudio(File file) throws IOException {
        MediaExtractor extractor = new MediaExtractor();
        try {
            extractor.setDataSource(file.getAbsolutePath());
            for (int i = 0; i < extractor.getTrackCount(); i++) {
                String mime = extractor.getTrackFormat(i).getString(MediaFormat.KEY_MIME);
                if (mime != null && mime.startsWith("audio/")) return true;
            }
            return false;
        } finally { extractor.release(); }
    }

    private static double prepareSlides(List<Slide> slides, File work, String jobId, int maxHeight, double duration,
                                        Engine.Progress progress) throws Exception {
        long frames = Math.max(slides.size(), Math.round(duration * FPS));
        StringBuilder list = new StringBuilder("ffconcat version 1.0\n");
        File raw = new File(work, "photo.image");
        int width = MAX_WIDTH, height = maxHeight;
        String name = "";
        for (int i = 0; i < slides.size(); i++) {
            int index = i;
            fetch(slides.get(i).urls(), raw, jobId,
                    fraction -> progress.changed((float) (25 + (index + fraction) * 55 / slides.size()), "downloading"));
            Bitmap image = decode(raw, width, height);
            try {
                if (i == 0) {
                    width = Math.max(2, image.getWidth() / 2 * 2);
                    height = Math.max(2, image.getHeight() / 2 * 2);
                }
                name = String.format(Locale.ROOT, "slide-%03d.jpg", i);
                Bitmap base = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888);
                try (OutputStream out = new FileOutputStream(new File(work, name))) {
                    Canvas canvas = new Canvas(base);
                    canvas.drawColor(Color.BLACK);
                    canvas.drawBitmap(image, (width - image.getWidth()) / 2f, (height - image.getHeight()) / 2f, null);
                    if (!base.compress(Bitmap.CompressFormat.JPEG, 93, out)) throw new IOException("tiktok_photo_media_error");
                } finally { base.recycle(); }
            } finally { image.recycle(); }
            long time = (i + 1) * frames / slides.size() - i * frames / slides.size();
            addSlide(list, name);
            list.append(String.format(Locale.ROOT, "duration %.9f%n", time / (double) FPS));
        }
        addSlide(list, name);
        Files.write(new File(work, "slides.ffconcat").toPath(), list.toString().getBytes(StandardCharsets.US_ASCII));
        return frames / (double) FPS;
    }

    private static Bitmap decode(File file, int width, int height) throws IOException {
        return ImageDecoder.decodeBitmap(ImageDecoder.createSource(file), (decoder, info, source) -> {
            int w = info.getSize().getWidth(), h = info.getSize().getHeight();
            double scale = Math.min(1, Math.min(width / (double) w, height / (double) h));
            decoder.setTargetSize(Math.max(1, (int) (w * scale)), Math.max(1, (int) (h * scale)));
            decoder.setAllocator(ImageDecoder.ALLOCATOR_SOFTWARE);
        });
    }

    private static void addSlide(StringBuilder list, String name) {
        list.append("file '").append(name).append("'\noption framerate ").append(FPS).append('\n');
    }
}
