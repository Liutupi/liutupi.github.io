const fs = require('fs');
const path = require('path');

// === 配置区域 ===
const PUBLIC_DIR = path.join(__dirname, 'public');
const MUSIC_DIR = path.join(PUBLIC_DIR, 'music');
const PODCAST_DIR = path.join(PUBLIC_DIR, 'podcast');
const LIBRARY_DIR = path.join(PUBLIC_DIR, 'library_books');
const CLINICAL_DIR = path.join(PUBLIC_DIR, 'clinical');
const RESEARCH_PAPERS_DIR = path.join(PUBLIC_DIR, 'research', 'papers');
const RESEARCH_IDEAS_DIR = path.join(PUBLIC_DIR, 'research', 'ideas');
const GALLERY_DIR = path.join(PUBLIC_DIR, 'gallery'); 
const VIDEO_DIR = path.join(PUBLIC_DIR, 'videos');
const RECOMMEND_DIR = path.join(PUBLIC_DIR, 'recommend');

const CONSTANTS_FILE = path.join(__dirname, 'constants.ts');
const PHOTO_COMPONENT_FILE = path.join(__dirname, 'components', 'PhotographySection.tsx');

const DEFAULT_AVATAR = '/avatar.png';

// 辅助函数
function findCover(dir, baseName) {
  const exts = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'];
  for (const ext of exts) {
    const coverPath = path.join(dir, baseName + ext);
    if (fs.existsSync(coverPath)) {
      return '/' + path.relative(PUBLIC_DIR, coverPath).replace(/\\/g, '/');
    }
  }
  return null; 
}

function parseName(fileName) {
  const name = path.parse(fileName).name;
  let author = '';
  let title = name;
  if (name.includes('-')) {
    const parts = name.split('-');
    author = parts[0].trim();
    title = parts.slice(1).join('-').trim();
  }
  return { name, author, title };
}

function getFileSize(filePath) {
  try {
    const stats = fs.statSync(filePath);
    return (stats.size / (1024 * 1024)).toFixed(1) + ' MB';
  } catch (e) { return 'Unknown'; }
}

function readPodcastInfo(dir, baseName) {
  const txtPath = path.join(dir, baseName + '.txt');
  let title = baseName;
  let description = '（暂无简介）';
  if (fs.existsSync(txtPath)) {
    try {
      const content = fs.readFileSync(txtPath, 'utf-8');
      const lines = content.split(/\r?\n/);
      if (lines.length > 0 && lines[0].trim()) title = lines[0].trim();
      if (lines.length > 1) description = lines.slice(1).join('\n').trim();
      title = title.replace(/'/g, "\\'");
      description = description.replace(/'/g, "\\'").replace(/\n/g, "\\n");
    } catch (e) {}
  }
  return { title, description };
}

// === 扫描任务 ===

function scanMusic() {
  if (!fs.existsSync(MUSIC_DIR)) return [];
  return fs.readdirSync(MUSIC_DIR).filter(f => f.toLowerCase().endsWith('.mp3'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file, idx) => {
      const info = parseName(file);
      const cover = findCover(MUSIC_DIR, info.name) || DEFAULT_AVATAR;
      return `  { id: 'm_${idx}', title: '${info.title}', artist: '${info.author||'刘土皮'}', album: '音乐驿站', duration: 'Audio', cover: '${cover}', url: '/music/${file}' }`;
    });
}

function scanPodcast() {
  if (!fs.existsSync(PODCAST_DIR)) return [];
  return fs.readdirSync(PODCAST_DIR).filter(f => f.toLowerCase().endsWith('.mp3'))
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true })) 
    .map((file, idx) => {
      const info = parseName(file);
      const cover = findCover(PODCAST_DIR, info.name) || DEFAULT_AVATAR;
      const meta = readPodcastInfo(PODCAST_DIR, info.name);
      return `  { id: 'p_${idx}', title: '${meta.title}', date: '2024', duration: 'Podcast', description: '${meta.description}', cover: '${cover}', audioUrl: '/podcast/${file}' }`;
    });
}

function scanLibrary() {
  if (!fs.existsSync(LIBRARY_DIR)) return [];
  return fs.readdirSync(LIBRARY_DIR).filter(f => /\.(pdf|epub|mobi|azw3)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file, idx) => {
      const info = parseName(file);
      const cover = findCover(LIBRARY_DIR, info.name) || DEFAULT_AVATAR;
      return `  { id: 'lib_${idx}', title: '${info.title}', artist: '${info.author||'刘土皮收藏'}', cover: '${cover}', type: 'book', link: '/library_books/${file}' }`;
    });
}

function scanClinical() {
  if (!fs.existsSync(CLINICAL_DIR)) return [];
  const categories = ['textbook', 'guideline', 'drug', 'personal_notes'];
  let all = [];
  categories.forEach(cat => {
    const dir = path.join(CLINICAL_DIR, cat);
    if(fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter(f => /\.(pdf|docx|xlsx|pptx)$/i.test(f));
      all = all.concat(files.map((file, idx) => {
        const info = parseName(file);
        const size = getFileSize(path.join(dir, file));
        const ext = path.extname(file).substring(1).toUpperCase();
        return `  { id: 'c_${cat}_${idx}', category: '${cat}', title: '${info.title}', author: '${info.author||'刘土皮收藏'}', format: '${ext}', size: '${size}', nasPath: '/clinical/${cat}/${file}' }`;
      }));
    }
  });
  return all;
}

function scanResearchPapers() {
  if (!fs.existsSync(RESEARCH_PAPERS_DIR)) return [];
  const categories = ['review', 'clinical', 'methodology'];
  let all = [];
  categories.forEach(cat => {
    const dir = path.join(RESEARCH_PAPERS_DIR, cat);
    if(fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter(f => /\.(pdf)$/i.test(f));
      all = all.concat(files.map((file, idx) => {
        const title = path.parse(file).name;
        return `  { id: 'paper_${cat}_${idx}', category: '${cat}', title: '${title.replace(/'/g, "\\'")}', fileName: '${file}', path: '/research/papers/${cat}/${file}' }`;
      }));
    }
  });
  return all;
}

function scanRecommendations() {
  const items = [];
  const types = { 'reading': 'book', 'watching': 'movie', 'listening': 'music' };
  if (!fs.existsSync(RECOMMEND_DIR)) return [];
  Object.keys(types).forEach(folderName => {
    const dir = path.join(RECOMMEND_DIR, folderName);
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    files.forEach((file, idx) => {
      const baseName = path.parse(file).name;
      const cover = '/' + path.relative(PUBLIC_DIR, path.join(dir, file)).replace(/\\/g, '/');
      const type = types[folderName];
      let title = baseName;
      let artist = '未知';
      let description = '';
      try {
        const txtPath = path.join(dir, baseName + '.txt');
        if (fs.existsSync(txtPath)) {
          const content = fs.readFileSync(txtPath, 'utf-8').split(/\r?\n/);
          if(content[0]) title = content[0].trim();
          if(content[1]) artist = content[1].trim();
          if(content[2]) description = content.slice(2).join(' ').trim();
        }
      } catch (e) {}
      title = title.replace(/'/g, "\\'");
      artist = artist.replace(/'/g, "\\'");
      description = description.replace(/'/g, "\\'");
      items.push(`  { id: 'rec_${folderName}_${idx}', type: '${type}', title: '${title}', artist: '${artist}', cover: '${cover}', description: '${description}' }`);
    });
  });
  return items;
}

function scanGallery() {
  const items = [];
  if (fs.existsSync(VIDEO_DIR)) {
    const vids = fs.readdirSync(VIDEO_DIR).filter(f => /\.(mp4|mov|webm|ogg|m4v)$/i.test(f));
    vids.forEach(file => {
      const info = parseName(file);
      const cover = findCover(VIDEO_DIR, info.name); 
      const coverProp = cover ? `, cover: '${cover}'` : '';
      items.push(`  { type: 'video', src: '/videos/${file}', title: '${info.title}'${coverProp} }`);
    });
  }
  if (fs.existsSync(GALLERY_DIR)) {
    const pics = fs.readdirSync(GALLERY_DIR).filter(f => /\.(jpg|jpeg|png|gif|webp|bmp|svg|tiff)$/i.test(f));
    pics.forEach(file => {
      const info = parseName(file);
      items.push(`  { type: 'image', src: '/gallery/${file}', title: '${info.title}' }`);
    });
  }
  return items;
}

// === 智能扫描灵感池 (升级版) ===
function scanResearchIdeas() {
  if (!fs.existsSync(RESEARCH_IDEAS_DIR)) return [];

  const stages = { '1_pool': 'pool', '2_filtering': 'filtering', '3_target': 'target' };
  let allIdeas = [];

  Object.keys(stages).forEach(folderName => {
    const dir = path.join(RESEARCH_IDEAS_DIR, folderName);
    const status = stages[folderName];
    
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter(f => f.endsWith('.txt'));
      console.log(`   └─ ${status}: 发现 ${files.length} 个灵感`);
      
      files.forEach((file, idx) => {
        const title = path.parse(file).name;
        // 默认值
        let tag = 'Clinical';
        let feasibility = 5;
        let notes = '暂无备注';

        // 读取 txt 内容 (支持中文冒号和关键词)
        try {
          const content = fs.readFileSync(path.join(dir, file), 'utf8');
          const lines = content.split(/\r?\n/);
          lines.forEach(line => {
            // 统一把中文冒号转成英文，并去掉空格
            const normalized = line.replace('：', ':').trim();
            
            if (normalized.includes(':')) {
              const [key, ...valParts] = normalized.split(':');
              const val = valParts.join(':').trim();
              const lowerKey = key.toLowerCase().trim();

              // 关键词匹配
              if (['tag', '类型', '标签'].includes(lowerKey)) tag = val;
              if (['feasibility', '可行性', '分数'].includes(lowerKey)) {
                // 如果填的是数字，转数字；如果是"未知"，默认给5分
                const num = parseInt(val);
                feasibility = isNaN(num) ? 5 : num;
              }
              if (['notes', '备注', '依据', '说明', '原因'].includes(lowerKey)) notes = val;
            }
          });
        } catch (e) {}

        allIdeas.push(`  {
    id: 'idea_${status}_${idx}',
    title: '${title}',
    tag: '${tag}',
    status: '${status}',
    feasibility: ${feasibility},
    notes: '${notes.replace(/'/g, "\\'")}'
  }`);
      });
    }
  });
  return allIdeas;
}

// 主程序
try {
  console.log("🚀 开始全站资源扫描...");
  let constContent = fs.readFileSync(CONSTANTS_FILE, 'utf8');
  
  const replacers = [
    { regex: /(\/\/ === MUSIC_SCAN_START ===)[\s\S]*?(\/\/ === MUSIC_SCAN_END ===)/, data: scanMusic() },
    { regex: /(\/\/ === PODCAST_SCAN_START ===)[\s\S]*?(\/\/ === PODCAST_SCAN_END ===)/, data: scanPodcast() },
    { regex: /(\/\/ === LIBRARY_SCAN_START ===)[\s\S]*?(\/\/ === LIBRARY_SCAN_END ===)/, data: scanLibrary() },
    { regex: /(\/\/ === CLINICAL_SCAN_START ===)[\s\S]*?(\/\/ === CLINICAL_SCAN_END ===)/, data: scanClinical() },
    { regex: /(\/\/ === PAPERS_SCAN_START ===)[\s\S]*?(\/\/ === PAPERS_SCAN_END ===)/, data: scanResearchPapers() },
    { regex: /(\/\/ === RECOMMEND_SCAN_START ===)[\s\S]*?(\/\/ === RECOMMEND_SCAN_END ===)/, data: scanRecommendations() },
    { regex: /(\/\/ === IDEAS_SCAN_START ===)[\s\S]*?(\/\/ === IDEAS_SCAN_END ===)/, data: scanResearchIdeas() },
  ];

  replacers.forEach(({ regex, data }) => {
    if (constContent.match(regex)) {
      constContent = constContent.replace(regex, `$1\n${data.join(',\n')}\n  $2`);
    }
  });
  fs.writeFileSync(CONSTANTS_FILE, constContent, 'utf8');
  console.log("✅ constants.ts 更新完毕");

  if (fs.existsSync(PHOTO_COMPONENT_FILE)) {
    let photoContent = fs.readFileSync(PHOTO_COMPONENT_FILE, 'utf8');
    const galleryData = scanGallery();
    const galleryRegex = /(\/\/ === GALLERY_SCAN_START ===)[\s\S]*?(\/\/ === GALLERY_SCAN_END ===)/;
    if (photoContent.match(galleryRegex)) {
      photoContent = photoContent.replace(galleryRegex, `$1\n${galleryData.join(',\n')}\n  $2`);
      fs.writeFileSync(PHOTO_COMPONENT_FILE, photoContent, 'utf8');
      console.log("✅ PhotographySection.tsx 更新完毕");
    }
  }
  console.log("\n🎉 大功告成！");
} catch (e) {
  console.error("❌ 错误:", e.message);
}