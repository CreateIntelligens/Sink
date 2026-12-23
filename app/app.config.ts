export default defineAppConfig({
  title: 'aiurl.tw 短網址',
  email: 'info@aicreate360.com',
  github: 'https://github.com/CreateIntelligens',
  twitter: '',
  telegram: '',
  discord: '',
  blog: 'https://www.aicreate360.com',
  description: '短網址',
  image: '/banner.png',
  company: {
    name: '創造智能科技股份有限公司',
    nameEnglish: 'aiurl.tw',
    taxId: '90510433',
    representative: '高明慧   (02)2791-3588',
    address: '台北市內湖區舊宗路1段159號9樓',
    addressEnglish: '3F., No. 159, Sec. 1, Jiuzong Rd., Neihu Dist., Taipei City 114503 , Taiwan',
  },
  previewTTL: 300, // 5 minutes
  slugRegex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/i,
  reserveSlug: [
    'dashboard',
    'mcp',
    '.webmcp',
    'api',
  ],
})
