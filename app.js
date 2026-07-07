// ============================================
//  星辰科技 — Express 服务器入口
//  执行 node app.js 启动
// ============================================
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 模板引擎配置
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// 静态资源托管
app.use(express.static(path.join(__dirname, 'public')));

// 首页路由
app.get('/', (req, res, next) => {
  try {
    res.render('index', {
      title: '星辰科技 - 用技术驱动未来',
      currentYear: new Date().getFullYear()
    });
  } catch (err) {
    next(err);
  }
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('=== 服务器错误详情 ===');
  console.error(err.stack || err);
  res.status(500).send('服务器内部错误: ' + err.message);
});

app.listen(PORT, () => {
  console.log('星辰科技网站已启动: http://localhost:' + PORT);
});
