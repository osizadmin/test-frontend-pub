const path = require("path");
const express = require("express");
const fs = require("fs");
const axios = require("axios");

const app = express();
const port = process.env.PORT;
const apiURL = "https://icoswagcoinbackend.osizdemos.com/api/v1/";
const indexPath = path.join(__dirname, "../build/index.html");

const headers = {
  'cache-control': 'no-cache',
  'content-type': 'application/json',
  'fghTdhj': 'UjhdkjwjkGHGSTvdhj'

}

const renderPageWithMeta = async (res, pageType, canonicalUrl) => {
  console.log("🚀 ~ renderPageWithMeta ~ pageType:", pageType)
  console.log("🚀 ~ renderPageWithMeta ~ canonicalUrl:", canonicalUrl)
  try {
    const raw = fs.readFileSync(indexPath, "utf-8");
    console.log("🚀 ~ renderPageWithMeta ~ data:", `${apiURL}meta-details?pageType=${pageType}`)
    const { data } = await axios.get(`${apiURL}meta-details?pageType=${pageType}`, { headers });
    if (data?.status === true) {
      const meta = data.data;
      const result = raw
        .replace(/__PAGE_TITLE__/g, meta.metaTitle || '')
        .replace(/__PAGE_DES__/g, meta.metaDescription || '')
        .replace(/__PAGE_KEY__/g, meta.metaKeywords || '')
        .replace(/__PAGE_OGIMAGE__/g, meta.ogImage || '')
        .replace(/__PAGE_TWITTERIMAGE__/g, meta.twitterUrl || '')
        .replace(/__PAGE_CANONICAL__/g, canonicalUrl || '');
      console.log("🚀 ~ renderPageWithMeta ~ canonicalUrl:", canonicalUrl)

      return res.send(result);
    }
  } catch (error) {
    console.error(`Error in ${pageType} route:`, error.message);
    return res.status(500).send("Internal Server Error");
  }
};

const renderPageWithMetaBlog = async (res, name, canonicalUrl) => {
  console.log("🚀 ~ renderPageWithMetaBlog ~ canonicalUrl:", canonicalUrl)
  try {
    const raw = fs.readFileSync(indexPath, "utf-8");
    const { data } = await axios.get(`${apiURL}blog/${name}`, { headers });
    if (data?.status === true) {
      const meta = data.data;
      const result = raw
        .replace(/__PAGE_TITLE__/g, meta.metaTitle || '')
        .replace(/__PAGE_DES__/g, meta.metaDescription || '')
        .replace(/__PAGE_KEY__/g, meta.metaKeywords || '')
        .replace(/__PAGE_OGIMAGE__/g, meta.blogImage || '')
        .replace(/__PAGE_TWITTERIMAGE__/g, meta.blogImage || '')
        .replace(/__PAGE_CANONICAL__/g, canonicalUrl || '');
      console.log("🚀 ~ renderPageWithMetaBlog ~ canonicalUrl:", canonicalUrl)

      return res.send(result);
    }
  } catch (error) {
    return res.status(500).send("Internal Server Error");
  }
};

const renderPageWithMetaSupport = async (res, name, canonicalUrl) => {
  console.log("🚀 ~ renderPageWithMetaSupport ~ canonicalUrl:", canonicalUrl)
  try {
    const raw = fs.readFileSync(indexPath, "utf-8");
    const data = await axios.get(`${apiURL}user/ticket/single-ticket/?id=${name}`, { headers });
    if (data?.data?.status === true) {
      const meta = data?.data?.metaData;
      const result = raw
        .replace(/__PAGE_TITLE__/g, meta.metaTitle || '')
        .replace(/__PAGE_DES__/g, meta.metaDescription || '')
        .replace(/__PAGE_KEY__/g, meta.metaKeywords || '')
        .replace(/__PAGE_OGIMAGE__/g, meta.ogImage || '')
        .replace(/__PAGE_TWITTERIMAGE__/g, meta.twitterUrl || '')
        .replace(/__PAGE_CANONICAL__/g, canonicalUrl || '');
      console.log("🚀 ~ renderPageWithMetaSupport ~ canonicalUrl:", canonicalUrl)

      return res.send(result);
    }
  } catch (error) {
    return res.status(500).send("Internal Server Error");
  }
};

app.get('/sitemap.xml', function (req, res) {
  try {
    // 1. Read the static XML file
    const staticXmlPath = path.join(__dirname, './public/sitemap.xml');
    const staticXml = fs.readFileSync(staticXmlPath, 'utf8');

    // 2. Fetch blog data
    axios.get(apiURL + 'getBlogs', { headers })
      .then(function (response) {
        const dynamicXml = generateSitemapXml(response.data);

        // 3. Merge static and dynamic XML
        const mergedXml = mergeSitemaps(staticXml, dynamicXml);

        // 4. Send combined sitemap
        res.setHeader('Content-Type', 'application/xml');
        res.write(mergedXml);
        res.end();
      })
      .catch(function (error) {
        console.error('Error fetching blog data:', error.message);
        res.status(500).send('Failed to fetch blog data.');
      });

  } catch (err) {
    console.error('Error reading static sitemap:', err.message);
    res.status(500).send('Failed to generate sitemap.');
  }
});

function generateSitemapXml(pages) {
  let xml = '';
  pages.data.forEach(function (page) {
    xml +=
      '  <url>\n' +
      '    <loc>https://icoswagcoin.osizdemos.com/blog/' + page.blogUrl + '</loc>\n' +
      '    <priority>1.00</priority>\n' +
      '    <changefreq>weekly</changefreq>\n' +
      '  </url>\n';
  });
  return xml;
}

function mergeSitemaps(staticXml, dynamicXmlContent) {
  // Remove the closing </urlset> from static XML
  const trimmed = staticXml.replace(/<\/urlset>\s*$/i, '');
  return trimmed + '\n' + dynamicXmlContent + '</urlset>';
}



// ✅ Dynamic meta routes
app.get("/", (req, res) => renderPageWithMeta(res, "Home", "https://icoswagcoin.osizdemos.com/"));
app.get("/privacy-policy", (req, res) => renderPageWithMeta(res, "Privacy", "https://icoswagcoin.osizdemos.com/privacy-policy"));
app.get("/terms", (req, res) => renderPageWithMeta(res, "Terms", "https://icoswagcoin.osizdemos.com/terms"));
app.get("/buy-token", (req, res) => renderPageWithMeta(res, "Buy", "https://icoswagcoin.osizdemos.com/buy-token"));
app.get("/connect-wallet", (req, res) => renderPageWithMeta(res, "Wallet", "https://icoswagcoin.osizdemos.com/connect-wallet"));
app.get("/blog", (req, res) => renderPageWithMeta(res, "Blog", "https://icoswagcoin.osizdemos.com/blog"));
app.get('/blog/:id', (req, res) => {
  const { id } = req.params;
  const protocol = req.protocol;
  const host = req.get('host');
  const canonicalUrl = `${protocol}://${host}/blog/${id}`;
  console.log("🚀 ~ canonicalUrl:", canonicalUrl)
  return renderPageWithMetaBlog(res, id, canonicalUrl);
});
app.get("/support-ticket", (req, res) => renderPageWithMeta(res, "SupportTicket", "https://icoswagcoin.osizdemos.com/support-ticket"));
app.get("/create-ticket", (req, res) => renderPageWithMeta(res, "CreateTicket", "https://icoswagcoin.osizdemos.com/create-ticket"));
app.get("/contact", (req, res) => renderPageWithMeta(res, "ContactUs", "https://icoswagcoin.osizdemos.com/contact"));
app.get("/gold-pegged-crypto-stablecoin", (req, res) => renderPageWithMeta(res, "stablecoin", "https://icoswagcoin.osizdemos.com/gold-pegged-crypto-stablecoin"));
app.get("/gold-backed-crypto-stablecoin", (req, res) => renderPageWithMeta(res, "backedstablecoin", "https://icoswagcoin.osizdemos.com/gold-backed-crypto-stablecoin"));

app.get('/chat/:id', (req, res) => {
  const { id } = req.params;
  const protocol = req.protocol;
  const host = req.get('host');
  const canonicalUrl = `${protocol}://${host}/chat/${id}`;
  console.log("🚀 ~ canonicalUrl:", canonicalUrl)
  console.log("🚀 ~ canonicalUrl:", canonicalUrl)
  console.log("🚀 ~ canonicalUrl:", canonicalUrl)
  return renderPageWithMetaSupport(res, id, canonicalUrl);
});

app.set('trust proxy', true);

// Serve static files after routes
app.use(express.static(path.resolve(__dirname, '../build')));

// Create HTTP or HTTPS server
let server;
if (process.env.NODE_ENV === 'devel') {
  const https = require("https");
  const options = {
    key: fs.readFileSync('osizdemos.key'),
    cert: fs.readFileSync('osizdemos.crt'),
  };
  server = https.createServer(options, app);
} else {
  const http = require("http");
  server = http.createServer(app);
}
server.listen(port, () => {
  console.log(`Front server running @ ${port}`);
});
