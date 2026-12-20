'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const strings = {
  tiktok_photos_unavailable:['TikTok no entregó las fotos. Comprueba que la publicación siga siendo pública.','TikTok did not provide the photos. Check that the post is still public.','O TikTok não entregou as fotos. Confira se a publicação ainda é pública.'],
  tiktok_photo_no_audio:['Esta publicación de fotos no tiene audio disponible.','This photo post has no available audio.','Esta publicação de fotos não tem áudio disponível.'],
  tiktok_photo_media_error:['TikTok no entregó todos los archivos de la publicación. Reintenta.','TikTok did not provide all the files for this post. Try again.','O TikTok não entregou todos os arquivos da publicação. Tente novamente.'],
  tiktok_photo_mp4:['Elige MP4 para crear un video con las fotos de TikTok.','Choose MP4 to make a video from the TikTok photos.','Escolha MP4 para criar um vídeo com as fotos do TikTok.'],
  tiktokPhoto:['1 foto de TikTok','1 TikTok photo','1 foto do TikTok'],
  tiktokPhotos:['{count} fotos de TikTok','{count} TikTok photos','{count} fotos do TikTok'],
invalid_collection:['Elige un enlace de una lista o canal de YouTube.','Choose a YouTube playlist or channel link.','Escolha um link de uma lista ou canal do YouTube.'],
post_without_video:['La publicación no contiene un video disponible.','This post does not contain an available video.','Esta publicação não contém um vídeo disponível.'],
x_post_required:['Pega el enlace a una publicación de X con video.','Paste a link to an X post with a video.','Cole o link de uma publicação do X com vídeo.'],
twitch_clip_required:['Pega el enlace a un clip de Twitch.','Paste a link to a Twitch clip.','Cole o link de um clipe da Twitch.'],
gallery:['Galería','Gallery','Galeria'],
viewGallery:['Ver galería','View gallery','Ver galeria'],
filterPlatform:['Filtrar por plataforma','Filter by platform','Filtrar por plataforma'],
allPlatforms:['Todas las plataformas','All platforms','Todas as plataformas'],
loadingGallery:['Cargando galería…','Loading gallery…','Carregando galeria…'],
emptyGallery:['Todavía no hay videos guardados','No saved videos yet','Ainda não há vídeos salvos'],
emptyGalleryHelp:['Los videos que descargues aparecerán aquí.','Your downloaded videos will appear here.','Os vídeos baixados aparecerão aqui.'],
emptyPlatform:['No hay videos de esta plataforma','No videos from this platform','Não há vídeos desta plataforma'],
emptyPlatformHelp:['Prueba otra plataforma o muestra todos los videos.','Choose another platform or show all videos.','Escolha outra plataforma ou mostre todos os vídeos.'],
profile:['Perfil','Profile','Perfil'],
home:['Inicio','Home','Início'],newDownload:['Nueva descarga','New download','Novo download'],downloads:['Descargas','Downloads','Downloads'],collections:['Listas y canales','Playlists & channels','Listas e canais'],tools:['Convertir y comprimir','Convert & compress','Converter e comprimir'],toolsShort:['Herramientas','Tools','Ferramentas'],history:['Historial','History','Histórico'],player:['Reproductor','Player','Reprodutor'],appearance:['Apariencia','Appearance','Aparência'],settings:['Configuración','Settings','Configurações'],more:['Más','More','Mais'],local:['En tu celular','On your phone','No seu celular'],private:['Tus archivos se procesan aquí.','Your files are processed here.','Seus arquivos são processados aqui.'],preparing:['Preparando…','Preparing…','Preparando…'],ready:['Lista','Ready','Pronto'],smart:['DESCARGA INTELIGENTE','SMART DOWNLOADS','DOWNLOAD INTELIGENTE'],welcome:['¿Qué quieres guardar hoy?','What will you save today?','O que você vai salvar hoje?'],intro:['Tus videos y canciones, siempre contigo.','Your videos and music, always with you.','Seus vídeos e músicas, sempre com você.'],links:['Enlace o varios enlaces','Link or multiple links','Um ou vários links'],paste:['Pegar','Paste','Colar'],linkHelp:['Pega un enlace por línea o comparte desde otra aplicación a VideoFlow.','Paste one link per line or share to VideoFlow from another app.','Cole um link por linha ou compartilhe com o VideoFlow de outro aplicativo.'],analyze:['Analizar video','Analyze video','Analisar vídeo'],analyzing:['Analizando…','Analyzing…','Analisando…'],detected:['VIDEO DETECTADO','VIDEO FOUND','VÍDEO ENCONTRADO'],downloadOptions:['Opciones de descarga','Download options','Opções de download'],track:['Pista de audio','Audio track','Faixa de áudio'],trackHelp:['Se muestran las pistas que el sitio permite descargar.','Tracks made available by the site are shown.','São exibidas as faixas disponibilizadas pelo site.'],addQueue:['Añadir a Descargas','Add to downloads','Adicionar aos downloads'],wholeCollection:['¿Una lista o un canal completo?','An entire playlist or channel?','Uma lista ou canal inteiro?'],collectionLink:['Importa su enlace desde Listas y canales.','Import its link in Playlists & channels.','Importe o link em Listas e canais.'],queued:['En cola','Queued','Na fila'],running:['Activas','Active','Ativos'],completed:['Completadas','Completed','Concluídos'],workQueue:['Tu cola de trabajo','Your work queue','Sua fila de tarefas'],removeCompleted:['Retirar completadas','Remove completed','Retirar concluídos'],removed:['Retiradas temporalmente','Temporarily removed','Removidos temporariamente'],restoreAll:['Restaurar todas','Restore all','Restaurar todos'],emptyAll:['Vaciar','Clear all','Esvaziar'],library:['TU BIBLIOTECA COMPLETA','YOUR ENTIRE LIBRARY','SUA BIBLIOTECA COMPLETA'],collectionIntro:['Una dirección. Todos sus videos disponibles.','One link. All its available videos.','Um endereço. Todos os vídeos disponíveis.'],youtubeCollection:['Colección de YouTube','YouTube collection','Coleção do YouTube'],collectionUrl:['Enlace de lista o canal','Playlist or channel link','Link da lista ou canal'],downloadCollection:['Descargar colección','Download collection','Baixar coleção'],collectionHelp:['Cada video se añade a la cola. Se omiten duplicados y entradas privadas; un error no detiene los demás.','Each video is queued. Duplicates and private entries are skipped; one error will not stop the others.','Cada vídeo entra na fila. Duplicatas e itens privados são ignorados; um erro não interrompe os demais.'],studio:['TUS ARCHIVOS, A TU MANERA','YOUR FILES, YOUR WAY','SEUS ARQUIVOS, DO SEU JEITO'],transform:['Convierte. Comprime. Guarda.','Convert. Compress. Save.','Converta. Comprima. Salve.'],originals:['Se crean archivos nuevos. Tus originales se conservan.','New files are created. Your originals are kept.','Novos arquivos são criados. Seus originais são mantidos.'],extractAudio:['Video a audio','Video to audio','Vídeo para áudio'],convertVideo:['Convertir video','Convert video','Converter vídeo'],compressVideo:['Comprimir','Compress','Comprimir'],chooseFiles:['Seleccionar archivos','Select files','Selecionar arquivos'],multipleFiles:['Puedes elegir varios videos o audios a la vez.','Select multiple videos or audio files at once.','Selecione vários vídeos ou áudios de uma vez.'],outputFormat:['Formato de salida','Output format','Formato de saída'],audioQuality:['Calidad de audio','Audio quality','Qualidade de áudio'],reduction:['Compresión','Compression','Compressão'],light:['Ligera · más calidad','Light · higher quality','Leve · mais qualidade'],balanced:['Equilibrada','Balanced','Equilibrada'],strong:['Alta · menor tamaño','Strong · smaller file','Alta · arquivo menor'],resolution:['Resolución','Resolution','Resolução'],keepOriginal:['Conservar original','Keep original','Manter original'],compressHelp:['El tamaño final depende del video. Si no se logra reducirlo, se avisa y se conserva el original.','Final size depends on the video. If it cannot be reduced, you are notified and the original is kept.','O tamanho final depende do vídeo. Se não for possível reduzi-lo, você será avisado e o original será mantido.'],convertFiles:['Procesar archivos','Process files','Processar arquivos'],toolsHelp:['El progreso aparece en Descargas. Los resultados se guardan en Descargas / VideoFlow.','Progress appears in Downloads. Results are saved to Downloads / VideoFlow.','O progresso aparece em Downloads. Os resultados são salvos em Downloads / VideoFlow.'],clearHistory:['Limpiar historial','Clear history','Limpar histórico'],searchHistory:['Buscar por título o plataforma','Search by title or platform','Buscar por título ou plataforma'],watch:['DALE AL PLAY','PRESS PLAY','APERTE O PLAY'],yourPlayer:['Tu reproductor local.','Your local player.','Seu reprodutor local.'],playerIntro:['Mira tus videos y sigue usando tu celular.','Watch your videos while using your phone.','Assista aos vídeos enquanto usa o celular.'],openMedia:['Abre un video o audio','Open a video or audio file','Abra um vídeo ou áudio'],playerHelp:['Controles táctiles, velocidad de reproducción y Picture-in-Picture. Pulsa PiP o ve a Inicio mientras se reproduce un video.','Touch controls, playback speed and Picture-in-Picture. Tap PiP or go Home while a video is playing.','Controles de toque, velocidade e Picture-in-Picture. Toque em PiP ou vá para Início durante a reprodução.'],openFile:['Abrir archivo','Open file','Abrir arquivo'],recentMedia:['Guardados recientemente','Recently saved','Salvos recentemente'],yourTaste:['A TU GUSTO','YOUR STYLE','SEU ESTILO'],makeYours:['Hazla a tu manera.','Make it yours.','Do seu jeito.'],instant:['Los cambios se aplican al instante y se guardan en tu celular.','Changes apply instantly and are saved on your phone.','As mudanças são aplicadas na hora e salvas no seu celular.'],mode:['Modo','Mode','Modo'],visualTheme:['Tema visual','Visual theme','Tema visual'],accent:['Color de acento','Accent color','Cor de destaque'],general:['General','General','Geral'],language:['Idioma','Language','Idioma'],concurrent:['Trabajos simultáneos','Concurrent jobs','Tarefas simultâneas'],concurrentHelp:['Un valor menor reduce el consumo de batería y memoria.','A lower value reduces battery and memory use.','Um valor menor reduz o consumo de bateria e memória.'],retention:['Guardar retiradas durante','Keep removed downloads for','Guardar removidos por'],days7:['7 días','7 days','7 dias'],days15:['15 días','15 days','15 dias'],days30:['30 días','30 days','30 dias'],retentionHelp:['Al vencer el plazo se elimina el registro temporal; los archivos y el historial se conservan.','After this period the temporary record expires; files and history are kept.','Após este prazo o registro temporário expira; os arquivos e o histórico são mantidos.'],connection:['Conexión','Connection','Conexão'],automatic:['Automática','Automatic','Automática'],destination:['Carpeta de destino','Destination folder','Pasta de destino'],storageHelp:['Los archivos se guardan en el almacenamiento compartido y puedes abrirlos desde Archivos.','Files are saved in shared storage and can be opened from Files.','Os arquivos são salvos no armazenamento compartilhado e podem ser abertos em Arquivos.'],session:['Sesión de los sitios','Site session','Sessão dos sites'],sessionHelp:['Si el sitio pide confirmar el acceso, puedes importar tus cookies en formato Netscape. Android no permite leer directamente las sesiones de otras apps.','If a site requests sign-in verification, import your cookies in Netscape format. Android cannot read other apps’ sessions directly.','Se o site pedir confirmação de acesso, importe seus cookies no formato Netscape. O Android não pode ler diretamente sessões de outros aplicativos.'],importCookies:['Importar cookies.txt','Import cookies.txt','Importar cookies.txt'],forgetSession:['Olvidar sesión','Forget session','Esquecer sessão'],cookieHelp:['Se guardan solo en el espacio privado de esta app hasta que pulses Olvidar sesión. No se incluyen en el historial.','They stay in this app’s private storage until you tap Forget session. They are not included in history.','Eles ficam no armazenamento privado deste app até tocar em Esquecer sessão. Não são incluídos no histórico.'],engine:['Motor de descarga','Download engine','Motor de download'],autoUpdate:['Comprobar actualizaciones al abrir','Check for updates on launch','Verificar atualizações ao abrir'],checkNow:['Comprobar ahora','Check now','Verificar agora'],updateHelp:['Se actualiza yt-dlp desde su proyecto oficial. FFmpeg viene incluido en la APK.','yt-dlp updates from its official project. FFmpeg is bundled in the APK.','O yt-dlp é atualizado pelo projeto oficial. O FFmpeg está incluído na APK.'],about:['Una versión independiente para tu celular.','An independent version for your phone.','Uma versão independente para seu celular.'],authorized:['Descarga contenido propio o que tengas permiso para guardar.','Download your own content or content you have permission to save.','Baixe conteúdo próprio ou que tenha permissão para salvar.'],content:['Contenido','Content','Conteúdo'],video:['Video con audio','Video with audio','Vídeo com áudio'],audio:['Solo audio','Audio only','Somente áudio'],silent:['Solo video · sin audio','Video only · no audio','Somente vídeo · sem áudio'],format:['Formato','Format','Formato'],quality:['Calidad','Quality','Qualidade'],best:['Mejor disponible','Best available','Melhor disponível'],autoTrack:['Automática · recomendada','Automatic · recommended','Automática · recomendada'],cancel:['Cancelar','Cancel','Cancelar'],retry:['Reintentar','Retry','Tentar novamente'],restore:['Restaurar','Restore','Restaurar'],remove:['Retirar de la lista','Remove from list','Retirar da lista'],play:['Reproducir','Play','Reproduzir'],share:['Compartir','Share','Compartilhar'],open:['Abrir','Open','Abrir'],error:['Error','Error','Erro'],cancelled:['Cancelada','Cancelled','Cancelado'],interrupted:['Interrumpida','Interrupted','Interrompido'],downloading:['Descargando','Downloading','Baixando'],processing:['Procesando','Processing','Processando'],reconnecting:['Reintentando conexión…','Reconnecting…','Reconectando…'],emptyQueue:['Todavía no hay descargas','No downloads yet','Ainda não há downloads'],emptyQueueHelp:['Añade enlaces desde Inicio o convierte un archivo.','Add links from Home or convert a file.','Adicione links em Início ou converta um arquivo.'],emptyHistory:['Tu historial está vacío','Your history is empty','Seu histórico está vazio'],emptyRemoved:['No hay descargas retiradas','No removed downloads','Não há downloads removidos'],noResults:['No se encontraron resultados','No results found','Nenhum resultado encontrado'],added:['Añadido a la cola','Added to queue','Adicionado à fila'],saved:['Configuración guardada','Settings saved','Configurações salvas'],restored:['Registros restaurados sin descargar de nuevo','Records restored without downloading again','Registros restaurados sem baixar novamente'],cleared:['Registros eliminados. Tus archivos se conservan.','Records cleared. Your files are kept.','Registros apagados. Seus arquivos foram mantidos.'],imported:['Sesión importada','Session imported','Sessão importada'],noSession:['Sin sesión importada','No imported session','Sem sessão importada'],sessionSaved:['Sesión importada en esta app','Session imported in this app','Sessão importada neste app'],updating:['Comprobando…','Checking…','Verificando…'],updated:['Motor actualizado','Engine updated','Motor atualizado'],selectOne:['Pega un enlace para analizarlo.','Paste one link to analyze.','Cole um link para analisar.'],oneOnly:['Analiza un enlace a la vez; puedes descargar varios juntos.','Analyze one link at a time; you can download several together.','Analise um link por vez; você pode baixar vários juntos.'],selectFirst:['Selecciona al menos un archivo.','Select at least one file.','Selecione pelo menos um arquivo.'],loadingFiles:['Preparando archivos…','Preparing files…','Preparando arquivos…'],days:['días','days','dias'],auto:['Automático','System','Automático'],lightMode:['Claro','Light','Claro'],dark:['Oscuro','Dark','Escuro'],videoflow:['VideoFlow','VideoFlow','VideoFlow'],graphite:['Grafito','Graphite','Grafite'],ocean:['Océano','Ocean','Oceano'],forest:['Bosque','Forest','Floresta'],plum:['Ciruela','Plum','Ameixa'],sand:['Arena','Sand','Areia'],theme:['Del tema','Theme default','Do tema'],blue:['Azul','Blue','Azul'],green:['Verde','Green','Verde'],yellow:['Amarillo','Yellow','Amarelo'],pink:['Rosa','Pink','Rosa'],orange:['Naranja','Orange','Laranja'],purple:['Morado','Purple','Roxo'],white:['Blanco','White','Branco'],appRequired:['Abre esta interfaz desde la APK de Android.','Open this interface from the Android APK.','Abra esta interface pela APK Android.'],invalid_url:['Usa un enlace de una plataforma disponible en Inicio.','Use a link from a platform listed on Home.','Use um link de uma plataforma disponível na tela inicial.'],session_required:['El sitio solicita confirmar el acceso. Abre el video en tu navegador y, si es necesario, importa tus cookies en Configuración.','The site requests access verification. Open the video in your browser and, if needed, import your cookies in Settings.','O site pede confirmação de acesso. Abra o vídeo no navegador e, se necessário, importe seus cookies em Configurações.'],network_error:['No se pudo conectar con el servidor. Revisa tu conexión o prueba IPv4 en Configuración y pulsa Reintentar.','Could not connect to the server. Check your connection or try IPv4 in Settings, then tap Retry.','Não foi possível conectar ao servidor. Verifique a conexão ou tente IPv4 em Configurações e toque em Tentar novamente.'],format_unavailable:['Esa calidad o pista ya no está disponible. Analiza el enlace otra vez y elige otra opción.','That quality or track is unavailable. Analyze the link again and select another option.','Essa qualidade ou faixa não está disponível. Analise o link novamente e escolha outra opção.'],video_unavailable:['El sitio no permite acceder a este video. Puede ser privado, eliminado o estar restringido.','The site does not allow access to this video. It may be private, removed or restricted.','O site não permite acessar este vídeo. Ele pode ser privado, removido ou restrito.'],no_space:['No queda espacio suficiente en el celular.','Not enough free storage on your phone.','Não há espaço suficiente no celular.'],empty_collection:['No se encontraron videos accesibles en esa colección.','No accessible videos found in this collection.','Nenhum vídeo acessível encontrado nessa coleção.'],input_unavailable:['No se encuentra el archivo de origen. Selecciónalo otra vez.','Source file unavailable. Select it again.','Arquivo de origem indisponível. Selecione-o novamente.'],no_output:['No se generó un archivo completo. Prueba otro formato.','No complete output was generated. Try another format.','Nenhum arquivo completo foi gerado. Tente outro formato.'],already_compressed:['Este archivo ya está comprimido. Prueba una compresión más alta o una resolución menor. El original se conserva.','This file is already compressed. Try stronger compression or a lower resolution. Your original is kept.','Este arquivo já está comprimido. Tente uma compressão maior ou resolução menor. O original foi mantido.'],cookie_invalid:['Elige un archivo cookies.txt en formato Netscape con cookies vigentes de una plataforma compatible.','Choose a Netscape cookies.txt file with current cookies from a supported platform.','Escolha um arquivo cookies.txt em formato Netscape com cookies válidos de uma plataforma compatível.'],wait_jobs:['Espera a que terminen los trabajos antes de actualizar el motor.','Wait for jobs to finish before updating the engine.','Espere as tarefas terminarem antes de atualizar o motor.'],android_timeout:['Android detuvo el trabajo en segundo plano. Abre la app y pulsa Reintentar.','Android stopped background work. Open the app and tap Retry.','O Android interrompeu o trabalho em segundo plano. Abra o app e toque em Tentar novamente.'],file_unavailable:['No se puede abrir este archivo. Búscalo con Abrir archivo.','Cannot open this file. Select it with Open file.','Não foi possível abrir este arquivo. Selecione-o em Abrir arquivo.'],save_failed:['No se pudo guardar el archivo en Descargas.','Could not save the file to Downloads.','Não foi possível salvar o arquivo em Downloads.'],invalid_request:['No se pudo completar la operación.','The operation could not be completed.','Não foi possível concluir a operação.']
};
let cfg={language:'es',theme:'videoflow',mode:'dark',accent:'theme',retention:30,concurrent:2,connection:'auto',autoUpdate:true,quality:'720',format:'mp4'};
let snapshot={jobs:[],history:[],engine:{}}, currentPage='home', tool='audio', selection=[], analyzed=null, analysisUrl='', refreshing=false;
const t=key=>strings[key]?.[cfg.language==='en'?1:cfg.language==='pt'?2:0]??key;
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={profile:'M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 20a7 7 0 0 1 14 0',home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',download:'M12 3v13m-6-6 6 6 6-6M4 21h16',convert:'M4 5h15v10H4ZM8 2 4 5l4 3m8 14 4-3-4-3M5 19h15',list:'M3 5h17M3 10h12M3 15h8m5-1 6 4-6 4Z',history:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2',play:'M3 4h18v16H3Zm6 4 7 4-7 4Z',palette:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h5a4 4 0 0 0 4-4c0-4-5-6-9-6ZM7 8h.01M11 6h.01M16 8h.01M6 13h.01',settings:'m9 3-1 3-3-1-2 4 2 2-2 2 2 4 3-1 1 3h5l1-3 3 1 2-4-2-2 2-2-2-4-3 1-1-3Zm3 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6',menu:'M4 6h16M4 12h16M4 18h16',search:'M21 21l-5-5m2-6a7 7 0 1 0-14 0 7 7 0 0 0 14 0',folder:'M3 6h7l2 2h9v12H3Z',add:'M12 4v16M4 12h16'};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]||icons.download}"/></svg>`}
function paintIcons(root=document){root.querySelectorAll('i[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
const pending=new Map();let sequence=0;
function rpc(method,data={}){return new Promise((resolve,reject)=>{if(!window.Native){reject(new Error('appRequired'));return;}const id=String(++sequence);pending.set(id,{resolve,reject});try{window.Native.request(id,method,JSON.stringify(data));}catch(e){pending.delete(id);reject(e);}})}
window.nativeReply=(id,result,error)=>{const item=pending.get(id);if(!item)return;pending.delete(id);error?item.reject(new Error(error)):item.resolve(result)};
function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').hidden=true,5500)}
async function action(fn){try{return await fn()}catch(e){window.VideoFlowSounds?.play('error');toast(t(e.message));return null}}
function translate(){document.documentElement.lang=cfg.language;$$('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));$$('[data-placeholder]').forEach(el=>el.placeholder=t(el.dataset.placeholder));$('#pageTitle').textContent=t(currentPage==='home'?'newDownload':currentPage);paintIcons();}
function navigate(page){if(!$('#page-'+page))return;currentPage=page;$$('.page').forEach(el=>el.classList.toggle('active-page',el.id==='page-'+page));$$('[data-page]').forEach(el=>el.classList.toggle('active',el.dataset.page===page));$('#pageTitle').textContent=t(page==='home'?'newDownload':page);closeMenu();window.scrollTo({top:0});if(page==='history')renderHistory();if(page==='player')renderPlayer();if(page==='gallery')loadDownloadGallery(true);if(page==='collections')scheduleEstimate();}
function closeMenu(){$('#drawer').classList.remove('open');$('#scrim').hidden=true;}
function openMenu(){$('#drawer').classList.add('open');$('#scrim').hidden=false;}
window.goBack=()=>{if($('#drawer').classList.contains('open'))closeMenu();else if(currentPage!=='home')navigate('home');};
window.receiveShared=text=>{navigate('home');$('#urls').value=text;invalidate();toast(t('added').replace(t('added'),t('links')))};
const palettes={videoflow:['#0c111c','#141b29','#192332','#6795ff','#354f84','#5579c6'],graphite:['#181818','#232323','#2c2c2c','#8eaaff','#41444d','#606875'],ocean:['#071c26','#102c37','#153744','#3dcade','#164f6b','#227e92'],forest:['#0b1c15','#142b20','#1b392b','#3bd49e','#1e674c','#38936f'],plum:['#1c1426','#2c2038','#392c48','#b58aee','#5c477e','#8464ac'],sand:['#201c14','#30291e','#3b3224','#ebc37e','#775d35','#b48d52']};
const accents={blue:'#6795ff',green:'#3bd49e',yellow:'#f1cf58',pink:'#ef87ba',orange:'#ffa26f',purple:'#b58aee',white:'#e7edf7'};
function appearance(){const p=palettes[cfg.theme]||palettes.videoflow;const light=cfg.mode==='light'||cfg.mode==='auto'&&matchMedia('(prefers-color-scheme:light)').matches;const root=document.documentElement;root.dataset.mode=light?'light':'dark';root.dataset.preset=cfg.theme;for(const[key,value]of Object.entries({'--bg':light?'#f2f5fa':p[0],'--panel':light?'#ffffff':p[1],'--surface':light?'#edf1f7':p[2],'--primary':accents[cfg.accent]||(light?'#315fc5':p[3]),'--hero1':p[4],'--hero2':p[5]}))root.style.setProperty(key,value);root.style.setProperty('--soft',(accents[cfg.accent]||p[3])+'22');root.style.setProperty('--on',light&&cfg.accent==='theme'?'#ffffff':'#081322');}
function option(value,label){return `<option value="${esc(value)}">${esc(label)}</option>`}
function fillSelect(el,items,value){el.innerHTML=items.map(([v,label])=>option(v,label)).join('');if(items.some(i=>String(i[0])===String(value)))el.value=value;}
const videoFormats=[['mp4','MP4 · H.264 + AAC'],['mkv','MKV · Matroska'],['webm','WEBM · VP9 / Opus'],['mov','MOV · QuickTime'],['avi','AVI · MPEG-4']];
const audioFormats=[['mp3','MP3'],['ogg','OGG · Vorbis'],['m4a','M4A · AAC'],['flac','FLAC'],['wav','WAV'],['opus','Opus']];
function initOptions(container){container.innerHTML=`<label class="field full"><span>${t('content')}</span><select data-opt="mode">${[['video',t('video')],['audio',t('audio')],['silent',t('silent')]].map(([v,l])=>option(v,l)).join('')}</select></label><label class="field"><span>${t('format')}</span><select data-opt="format"></select></label><label class="field"><span data-quality-label>${t('quality')}</span><select data-opt="quality"></select></label>`;const mode=container.querySelector('[data-opt=mode]');mode.onchange=()=>{refreshOptions(container);updateTrack()};refreshOptions(container);}
function isTikTokPhotoLink(value) {
  try {
    const url = new URL(value);
    return (url.hostname === 'tiktok.com' || url.hostname.endsWith('.tiktok.com'))
      && /^\/@[^/]+\/photo\/\d+\/?$/.test(url.pathname);
  } catch (_) { return false; }
}
function refreshOptions(container) {
  const home = container.id === 'homeOptions';
  const photo = home && (analyzed?.photoCount > 0 || urlsFrom($('#urls').value).some(isTikTokPhotoLink));
  const mode = container.querySelector('[data-opt=mode]');
  const silentPhoto = photo && analyzed?.hasPhotoAudio === false;
  for (const item of mode.options) item.disabled = silentPhoto && item.value !== 'silent';
  if (silentPhoto) mode.value = 'silent';
  const audio = mode.value === 'audio';
  const format = container.querySelector('[data-opt=format]');
  const quality = container.querySelector('[data-opt=quality]');
  fillSelect(format, audio ? audioFormats : photo ? videoFormats.slice(0, 1) : videoFormats,
    format.value || (audio ? 'mp3' : cfg.format));
  const heights = home && analyzed ? analyzed.heights || [] : [2160, 1440, 1080, 720, 480, 360];
  fillSelect(quality, audio ? [[128, '128 kbps'], [192, '192 kbps'], [256, '256 kbps'], [320, '320 kbps']]
    : [['best', t('best')], ...heights.map(h => [h, h + 'p'])], audio ? '192' : cfg.quality);
  container.querySelector('[data-quality-label]').textContent = t(audio ? 'audioQuality' : 'quality');
  container.dataset.photo = String(photo);
}
function readOptions(container){const get=key=>container.querySelector(`[data-opt=${key}]`).value;const audio=get('mode')==='audio';return{mode:get('mode'),format:get('format'),quality:audio?'best':get('quality'),bitrate:audio?get('quality'):'192'};}
function updateTrack(){const hidden=!analyzed?.tracks?.length||$('#homeOptions [data-opt=mode]').value==='silent';$('#trackField').hidden=hidden;if(hidden)return;const selected=$('#track').value;fillSelect($('#track'),[['',t('autoTrack')],...analyzed.tracks.map((tr,i)=>[String(i),tr.label])],selected||'');}
function selectSource(name) {
  const buttons = $$('[data-source]');
  const selected = buttons.find(button => button.dataset.source === name);
  if (!selected) return;
  for (const button of buttons) {
    button.classList.toggle('selected', button === selected);
    button.setAttribute('aria-pressed', String(button === selected));
  }
  $('#urls').placeholder = selected.dataset.example;
  const direct = name === 'YouTube';
  const label = $('#download span');
  const help = $('#homeLinkHelp');
  label.dataset.i = direct ? 'downloadNow' : 'addQueue';
  help.dataset.i = direct ? 'directLinkHelp' : 'linkHelp';
  label.textContent = t(label.dataset.i);
  help.textContent = t(help.dataset.i);
}
function invalidate() {
  const previous = analyzed;
  analyzed = null;
  analysisUrl = '';
  $('#preview').hidden = true;
  $('#trackField').hidden = true;
  $('#analysisError').hidden = true;
  const options = $('#homeOptions');
  if (options.querySelector('select') && (previous || options.dataset.photo !== String(urlsFrom($('#urls').value).some(isTikTokPhotoLink)))) {
    refreshOptions(options);
  }
}
function urlsFrom(text){return [...new Set((text.match(/https?:\/\/[^\s<>"']+/g)||[]).map(u=>u.replace(/[),.;]+$/,'')))];}
async function analyze() {
  const urls = urlsFrom($('#urls').value);
  if (!urls.length) return toast(t('selectOne'));
  if (urls.length !== 1) return toast(t('oneOnly'));
  const button = $('#analyze');
  button.disabled = true;
  button.querySelector('span').textContent = t('analyzing');
  $('#analysisError').hidden = true;
  try {
    const result = await rpc('analyze', {url: urls[0]});
    if (urlsFrom($('#urls').value).join('') !== urls[0]) return;
    analyzed = result;
    analysisUrl = urls[0];
    selectSource(result.source);
    $('#videoTitle').textContent = result.title || result.url;
    const photos = result.photoCount ? t(result.photoCount === 1 ? 'tiktokPhoto' : 'tiktokPhotos').replace('{count}', result.photoCount) : '';
    $('#videoMeta').textContent = [result.uploader, photos, duration(result.duration)].filter(Boolean).join(' · ');
    const image = $('#thumbnail');
    image.hidden = !result.thumbnail;
    image.src = result.thumbnail || '';
    image.onerror = () => image.hidden = true;
    $('#preview').hidden = false;
    refreshOptions($('#homeOptions'));
    updateTrack();
  } catch (error) {
    window.VideoFlowSounds?.play('error');
    $('#analysisError').textContent = t(error.message);
    $('#analysisError').hidden = false;
  } finally {
    button.disabled = false;
    button.querySelector('span').textContent = t('analyze');
  }
}
async function enqueueDownloads(collection = false) {
  const button = $(collection ? '#importCollection' : '#download');
  if (button.disabled) return;
  const urls = urlsFrom($(collection ? '#collectionUrl' : '#urls').value);
  if (!urls.length) return toast(t('selectOne'));
  if (collection && urls.length !== 1) return toast(t('invalid_collection'));
  const options = readOptions($(collection ? '#collectionOptions' : '#homeOptions'));
  const jobs = urls.map(url => {
    const analysis = !collection && analysisUrl === url ? analyzed : null;
    return {kind: collection ? 'collection' : 'download', url, title: analysis?.title || url,
      direct: !collection && !analysis, ...options};
  });
  if (!collection && jobs.length === 1 && analyzed && analysisUrl === urls[0]
      && $('#track').value !== '' && options.mode !== 'silent') {
    const track = analyzed.tracks[Number($('#track').value)];
    if (track) {
      jobs[0].formatIds = track.ids;
      jobs[0].trackLabel = track.label;
    }
  }
  button.disabled = true;
  try {
    await rpc('enqueue', {jobs});
    toast(t('added'));
    navigate('downloads');
    await refresh();
  } finally {
    button.disabled = false;
  }
}
function bytes(value){const n=Number(value)||0;if(n<1024)return n+' B';if(n<1048576)return(n/1024).toFixed(1)+' KB';if(n<1073741824)return(n/1048576).toFixed(1)+' MB';return(n/1073741824).toFixed(2)+' GB';}
function duration(value){if(!value)return'';const n=Math.floor(value);return n>=3600?Math.floor(n/3600)+':'+String(Math.floor(n%3600/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0'):Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}

const preview = {key: '', request: null, result: null, error: '', timer: 0, busy: false};

function renderCollectionEstimate() {
  const result = preview.result;
  const hasSize = result?.estimated > 0;
  $('#collectionEstimate').hidden = !preview.request;
  $('#estimateLabel').textContent = t(hasSize && result.estimated < result.total ? 'sizeSubtotal' : 'sizeEstimate');
  $('#estimateBytes').textContent = hasSize ? '≈ ' + bytes(result.bytes) : '';
  $('#retryEstimate').hidden = !preview.error;
  let detail = t(preview.error || 'estimatingSize');
  if (hasSize) {
    detail = t('estimatedVideos').replace('{count}', result.estimated).replace('{total}', result.total);
    if (result.projectedFrom) detail += ' ' + t('sizeProjection').replace('{count}', result.projectedFrom);
    detail += ' ' + t('sizeMayVary');
  }
  $('#estimateDetail').textContent = detail;
}

function scheduleEstimate(force = false) {
  const input = $('#collectionUrl').value.trim();
  const request = input ? {url: input, ...readOptions($('#collectionOptions'))} : null;
  const key = JSON.stringify([request, cfg.connection, snapshot.session]);
  if (!force && preview.key === key) {
    renderCollectionEstimate();
    return;
  }
  preview.key = key;
  preview.request = request;
  preview.result = null;
  preview.error = '';
  clearTimeout(preview.timer);
  preview.timer = request ? setTimeout(calculateEstimate, 650) : 0;
  renderCollectionEstimate();
}

async function calculateEstimate() {
  preview.timer = 0;
  if (preview.busy || !preview.request) return;
  const request = preview.request;
  preview.busy = true;
  try {
    const result = await rpc('estimateCollection', request);
    if (request !== preview.request) return;
    if (result.estimated > 0) preview.result = result;
    else preview.error = 'sizeUnavailable';
  } catch (error) {
    if (request === preview.request) preview.error = error.message;
  } finally {
    preview.busy = false;
    if (request === preview.request) renderCollectionEstimate();
    else if (preview.request && !preview.timer) preview.timer = setTimeout(calculateEstimate, 0);
  }
}
function empty(key,help){return `<div class="empty"><i>${icon('download')}</i><strong>${esc(t(key))}</strong>${help?`<p>${esc(t(help))}</p>`:''}</div>`;}
function fileButtons(file){return `<button class="primary" data-file-action="play" data-uri="${esc(file.uri)}" data-name="${esc(file.name)}" data-mime="${esc(file.mime)}">${esc(t('play'))}</button><button class="secondary" data-file-action="share" data-uri="${esc(file.uri)}" data-name="${esc(file.name)}" data-mime="${esc(file.mime)}">${esc(t('share'))}</button><button class="secondary" data-file-action="open" data-uri="${esc(file.uri)}" data-name="${esc(file.name)}" data-mime="${esc(file.mime)}">${esc(t('open'))}</button>`;}
function jobCard(job,removed=false,history=false){const status=job.status||'completed';const running=['running','queued'].includes(status);const label=status==='running'?t(job.phase||'running'):t(status);const iconName=job.kind==='collection'?'list':job.kind==='download'?'download':'convert';const files=job.outputs||[];let actions='';if(removed)actions=`<button class="secondary" data-job="restore" data-id="${esc(job.id)}">${t('restore')}</button>`;else if(!history){if(running)actions=`<button class="secondary" data-job="cancel" data-id="${esc(job.id)}">${t('cancel')}</button>`;else{if(['error','cancelled','interrupted'].includes(status))actions+=`<button class="primary" data-job="retry" data-id="${esc(job.id)}">${t('retry')}</button>`;actions+=`<button class="secondary" data-job="remove" data-id="${esc(job.id)}">${t('remove')}</button>`;}}
if (!removed && !history && ['download', 'collection'].includes(job.kind) && /^https?:\/\//i.test(job.url || '')) {
  actions = `<button class="secondary" type="button" data-copy-job="${esc(job.id)}">${t('copyJobUrl')}</button>` + actions;
}
return `<article class="job"><div class="job-title"><i>${icon(iconName)}</i><div><h4>${esc(job.title||job.url||'VideoFlow')}</h4><div class="meta">${esc([job.source,(job.format||'').toUpperCase(),job.trackLabel].filter(Boolean).join(' · '))}</div></div><span class="status ${esc(status)}">${esc(label)}</span></div>${running?`<div class="progress-row"><progress max="100" value="${Math.min(100,Math.max(0,job.progress||0))}"></progress><small>${job.progress||0}%</small></div>`:''}${job.error&&status==='error'?`<p class="job-error">${esc(t(job.error))}</p>`:''}${job.count?`<p class="hint">${job.count} videos → ${esc(t('downloads'))}</p>`:''}${files.map(f=>`<p class="hint">${esc(f.name)} · ${bytes(f.bytes)}</p><div class="job-actions">${fileButtons(f)}</div>`).join('')}${actions?`<div class="job-actions">${actions}</div>`:''}</article>`;}
function renderJobs() {
  const active = snapshot.jobs.filter(j => !j.removedAt).reverse();
  const removed = snapshot.jobs.filter(j => j.removedAt).reverse();
  const filter = $('#downloadFilter').value;
  const order = $('#downloadOrder').value;
  const visible = active.filter(job => !filter || job.status === filter);
  if (order === 'oldest') visible.reverse();
  if (order === 'title') {
    const titles = new Intl.Collator(cfg.language, {sensitivity: 'base', numeric: true});
    visible.sort((a, b) => titles.compare(a.title || a.url || '', b.title || b.url || ''));
  }
  $('#jobs').innerHTML = visible.map(job => jobCard(job)).join('')
    || (active.length ? empty('emptyStatus') : empty('emptyQueue', 'emptyQueueHelp'));
  $('#removedJobs').innerHTML = removed.map(job => jobCard(job, true)).join('') || empty('emptyRemoved');
  $('#removedCount').textContent = removed.length;
  $('#retentionHint').textContent = cfg.retention + ' ' + t('days') + ' · ' + t('retentionHelp');
  $('#queuedCount').textContent = active.filter(job => job.status === 'queued').length;
  const running = active.filter(job => job.status === 'running').length;
  const completed = active.filter(job => job.status === 'completed').length;
  $('#activeCount').textContent = running;
  $('#doneCount').textContent = completed;
  for (const id of ['#sideCount', '#bottomCount']) {
    $(id).textContent = running;
    $(id).hidden = !running;
  }
  $('#restoreAll').disabled = !removed.length;
  $('#clearRemoved').disabled = !removed.length;
  $('#clearCompleted').disabled = !completed;
}
function renderHistory(){const query=$('#historySearch').value.toLowerCase();const history=[...snapshot.history].reverse().filter(j=>[j.title,j.url,j.source].join(' ').toLowerCase().includes(query));$('#historyList').innerHTML=history.map(j=>jobCard(j,false,true)).join('')||empty(query?'noResults':'emptyHistory');}
function renderPlayer(){const files=[...snapshot.history].reverse().flatMap(j=>j.outputs||[]).slice(0,8);$('#playerFiles').innerHTML=files.map(f=>`<article class="job"><h4>${esc(f.name)}</h4><small>${bytes(f.bytes)}</small><div class="job-actions">${fileButtons(f)}</div></article>`).join('')||empty('emptyHistory');}
async function refresh(){if(refreshing)return;refreshing=true;try{snapshot=await rpc('state');$('#engineStatus').textContent=t(snapshot.engine.ready?'ready':snapshot.engine.error?'error':'preparing');$('#engineVersion').textContent=snapshot.engine.error?t(snapshot.engine.error):snapshot.engine.version?'yt-dlp '+snapshot.engine.version+' · FFmpeg':t('preparing');$('#sessionState').textContent=t(snapshot.session?'sessionSaved':'noSession');$('#forgetCookies').disabled=!snapshot.session;renderJobs();if(currentPage==='history')renderHistory();if(currentPage==='player')renderPlayer();if(currentPage==='gallery')loadDownloadGallery();}finally{refreshing=false}}
function setTool(value){tool=value;$$('[data-tool]').forEach(el=>el.classList.toggle('selected',el.dataset.tool===value));$('#toolHeading').textContent=t(value==='audio'?'extractAudio':value==='video'?'convertVideo':'compressVideo');fillSelect($('#toolFormat'),tool==='audio'?audioFormats:videoFormats,tool==='audio'?'mp3':'mp4');$('#toolFormatField').hidden=tool==='compress';$('#toolBitrateField').hidden=tool!=='audio';$('#compressionField').hidden=tool!=='compress';$('#resolutionField').hidden=tool==='audio';$('#compressHelp').hidden=tool!=='compress';}
function renderSelection(){$('#selectedMedia').innerHTML=selection.map((file,i)=>`<div class="selected-file"><i>${icon('play')}</i><div><strong>${esc(file.name)}</strong><small>${bytes(file.bytes)} ${duration(file.duration)}</small></div><button data-unselect="${i}" aria-label="${esc(t('remove'))}">×</button></div>`).join('');$('#convertFiles').disabled=!selection.length;}
async function chooseFiles(){const button=$('#selectMedia');button.disabled=true;button.querySelector('strong').textContent=t('loadingFiles');try{const files=await rpc('pick',{kind:'media'});for(const f of files)selection.push(f);renderSelection();}finally{button.disabled=false;button.querySelector('strong').textContent=t('chooseFiles')}}
async function convert(){if(!selection.length)return toast(t('selectFirst'));const jobs=selection.map(f=>({kind:tool==='compress'?'compress':'convert',title:f.name,source:'Local',sourcePath:f.sourcePath,duration:f.duration||0,format:tool==='compress'?'mp4':$('#toolFormat').value,bitrate:$('#toolBitrate').value,height:tool==='audio'?'keep':$('#toolHeight').value,level:$('#compressionLevel').value}));await rpc('enqueue',{jobs});selection=[];renderSelection();toast(t('added'));navigate('downloads');await refresh();}
function renderAppearance(){$('#modeChoices').innerHTML=[['auto','auto'],['light','lightMode'],['dark','dark']].map(([value,key])=>`<button class="mode-choice ${cfg.mode===value?'selected':''}" data-mode="${value}"><span class="sample"></span>${esc(t(key))}</button>`).join('');$('#themeChoices').innerHTML=Object.entries(palettes).map(([key,p])=>`<button class="theme-choice ${cfg.theme===key?'selected':''}" data-theme="${key}" style="--sample-bg:${p[0]};--sample-accent:${p[3]}"><span class="sample"><span></span></span>${esc(t(key))}</button>`).join('');$('#accentChoices').innerHTML=['theme',...Object.keys(accents)].map(key=>`<button class="accent-choice ${cfg.accent===key?'selected':''}" data-accent="${key}"><span class="swatch" style="--swatch:${accents[key]||(palettes[cfg.theme]||palettes.videoflow)[3]}"></span>${esc(t(key))}</button>`).join('');}
async function configure(changes,notify=true){const previous={...cfg};cfg={...cfg,...changes};appearance();try{cfg=await rpc('settings',changes);if(changes.language){translate();initOptions($('#homeOptions'));initOptions($('#collectionOptions'));setTool(tool);renderJobs();renderHistory();renderPlayer();renderSelection();updateTrack();}renderAppearance();if(notify)toast(t('saved'));}catch(e){cfg=previous;appearance();throw e;}}
function settingsFields(){for(const key of ['language','concurrent','retention','connection'])$('#'+key).value=cfg[key];$('#autoUpdate').checked=cfg.autoUpdate;}
document.addEventListener('click',event=>{const page=event.target.closest('[data-page]');if(page){navigate(page.dataset.page);return}const source=event.target.closest('[data-source]');if(source){selectSource(source.dataset.source);return}const btn=event.target.closest('button');if(!btn||btn.disabled)return;if(btn.dataset.job){action(async()=>{await rpc(btn.dataset.job,{id:btn.dataset.id});if(btn.dataset.job==='restore')toast(t('restored'));await refresh()});return}if(btn.dataset.fileAction){action(()=>rpc(btn.dataset.fileAction,{uri:btn.dataset.uri,name:btn.dataset.name,mime:btn.dataset.mime}));return}if(btn.dataset.unselect!==undefined){selection.splice(Number(btn.dataset.unselect),1);renderSelection();return}if(btn.dataset.tool){setTool(btn.dataset.tool);return}if(btn.dataset.theme){action(()=>configure({theme:btn.dataset.theme,accent:'theme'},false));return}if(btn.dataset.mode){action(()=>configure({mode:btn.dataset.mode},false));return}if(btn.dataset.accent){action(()=>configure({accent:btn.dataset.accent},false));}});
$('#menuButton').onclick=openMenu;$('#moreButton').onclick=openMenu;$('#scrim').onclick=closeMenu;
$('#paste').onclick=()=>action(async()=>{$('#urls').value=await rpc('clipboard');invalidate()});$('#urls').addEventListener('input',invalidate);$('#analyze').onclick=()=>action(analyze);$('#download').onclick=()=>action(()=>enqueueDownloads(false));$('#importCollection').onclick=()=>action(()=>enqueueDownloads(true));$('#selectMedia').onclick=()=>action(chooseFiles);$('#convertFiles').onclick=()=>action(convert);$('#openPlayer').onclick=()=>action(()=>rpc('pick',{kind:'player'}));$('#historySearch').oninput=renderHistory;
$('#restoreAll').onclick=()=>action(async()=>{await rpc('restore',{id:'all'});toast(t('restored'));await refresh()});$('#clearRemoved').onclick=()=>action(async()=>{if(await rpc('confirmClearRemoved'))toast(t('cleared'));await refresh()});$('#clearHistory').onclick=()=>action(async()=>{if(await rpc('confirmClearHistory'))toast(t('cleared'));await refresh()});$('#clearCompleted').onclick=()=>action(async()=>{await rpc('clearCompleted');await refresh()});
for(const key of ['language','concurrent','retention','connection'])$('#'+key).onchange=()=>action(()=>configure({[key]:['concurrent','retention'].includes(key)?Number($('#'+key).value):$('#'+key).value}));$('#autoUpdate').onchange=()=>action(()=>configure({autoUpdate:$('#autoUpdate').checked}));
$('#importCookies').onclick=()=>action(async()=>{if(await rpc('pick',{kind:'cookies'}))toast(t('imported'));await refresh()});$('#forgetCookies').onclick=()=>action(async()=>{await rpc('forgetCookies');await refresh()});
$('#updateEngine').onclick=()=>action(async()=>{const button=$('#updateEngine');button.disabled=true;button.textContent=t('updating');try{await rpc('update');toast(t('updated'));await refresh()}finally{button.disabled=false;button.textContent=t('checkNow')}});
matchMedia('(prefers-color-scheme:light)').addEventListener('change',appearance);
async function start(){translate();initOptions($('#homeOptions'));initOptions($('#collectionOptions'));setTool('audio');renderAppearance();renderJobs();paintIcons();try{snapshot=await rpc('state');cfg={...cfg,...snapshot.settings};translate();settingsFields();appearance();renderAppearance();initOptions($('#homeOptions'));initOptions($('#collectionOptions'));setTool(tool);await refresh();}catch(e){if(window.Native)toast(t(e.message));}setInterval(()=>{if(!document.hidden&&window.Native)refresh().catch(()=>{});},1400);}
Object.assign(strings, wallpaperCopy);
Object.assign(strings, {
  downloadNow: ['Descargar ahora', 'Download now', 'Baixar agora'],
  directLinkHelp: ['Pega un enlace por línea. Puedes descargar de inmediato o analizar un video para ver sus calidades y pistas de audio.', 'Paste one link per line. Download right away or analyze a video to see its quality options and audio tracks.', 'Cole um link por linha. Baixe na hora ou analise um vídeo para ver as opções de qualidade e as faixas de áudio.'],
  youtube_video_required: ['Pega un enlace de video de YouTube. Para listas y canales, usa su apartado.', 'Paste a YouTube video link. Use Playlists and channels for collections.', 'Cole um link de vídeo do YouTube. Para listas e canais, use a seção correspondente.'],
  preparingMp4: ['Preparando MP4 para edición', 'Preparing MP4 for editing', 'Preparando MP4 para edição'],
  mp4_incompatible: ['No se pudo preparar un MP4 con los códecs esperados.', 'Could not prepare an MP4 with the expected codecs.', 'Não foi possível preparar um MP4 com os codecs esperados.'],
  filterStatus: ['Filtrar por estado', 'Filter by status', 'Filtrar por status'],
  allStatuses: ['Todos los estados', 'All statuses', 'Todos os status'],
  onlyErrors: ['Solo errores', 'Errors only', 'Só erros'],
  sortDownloads: ['Ordenar por', 'Sort by', 'Ordenar por'],
  newest: ['Más recientes', 'Newest first', 'Mais recentes'],
  oldest: ['Más antiguos', 'Oldest first', 'Mais antigos'],
  titleOrder: ['Título (A–Z)', 'Title (A–Z)', 'Título (A–Z)'],
  emptyStatus: ['No hay descargas con ese estado.', 'No downloads match this status.', 'Nenhum download com esse status.'],
  copyJobUrl: ['Copiar enlace', 'Copy link', 'Copiar link'],
  linkCopied: ['Enlace copiado', 'Link copied', 'Link copiado'],
  sizeEstimate: ['Tamaño estimado de la colección', 'Estimated collection size', 'Tamanho estimado da coleção'],
  sizeSubtotal: ['Subtotal estimado de la colección', 'Estimated collection subtotal', 'Subtotal estimado da coleção'],
  estimatingSize: ['Calculando el tamaño…', 'Estimating the size…', 'Calculando o tamanho…'],
  sizeUnavailable: ['No se pudo estimar el tamaño con los datos disponibles.', 'The available data was insufficient to estimate the size.', 'Os dados disponíveis não foram suficientes para estimar o tamanho.'],
  recalculateSize: ['Volver a calcular', 'Recalculate', 'Calcular novamente'],
  estimatedVideos: ['Estimados {count} de {total}.', 'Estimated {count} of {total}.', 'Estimados {count} de {total}.'],
  sizeProjection: ['Proyección a partir de una muestra de {count}.', 'Projected from a sample of {count}.', 'Projeção baseada em uma amostra de {count}.'],
  sizeMayVary: ['El tamaño final puede variar.', 'The final size may vary.', 'O tamanho final pode variar.'],
});
$('#downloadFilter').addEventListener('change', renderJobs);
$('#downloadOrder').addEventListener('change', renderJobs);
$('#jobs').addEventListener('click', event => {
  const button = event.target.closest('[data-copy-job]');
  if (button) action(async () => {
    await rpc('copyJobUrl', {id: button.dataset.copyJob});
    toast(t('linkCopied'));
  });
});
$('#collectionUrl').addEventListener('input', () => scheduleEstimate());
$('#collectionOptions').addEventListener('change', () => scheduleEstimate());
$('#retryEstimate').onclick = () => scheduleEstimate(true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&window.Native)refresh().catch(()=>{})});
start();
initMobileWallpapers();
