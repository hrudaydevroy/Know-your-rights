const fs = require('fs');

// Generate comprehensive articles database
const categories = [
  'Women Rights',
  'Cyber & Digital Rights',
  'Consumer Rights',
  'Employment Rights',
  'Child Protection Rights',
  'Senior Citizen Rights',
  'Constitutional Rights',
  'Environmental Rights',
  'Housing and Property Rights',
  'Healthcare Rights',
  'Financial and Banking Rights',
  'Transportation Rights',
  'Human Rights',
  'Education Rights',
  'Agricultural Rights'
];

const articleTemplates = {
  'Women Rights': [
    { title: 'Workplace Sexual Harassment', desc: 'Protection against sexual harassment in workplace', keywords: ['harassment', 'workplace', 'women'] },
    { title: 'Domestic Violence Protection', desc: 'Legal remedies and protection from domestic abuse', keywords: ['violence', 'domestic', 'abuse'] },
    { title: 'Equal Pay for Equal Work', desc: 'Right to equal compensation regardless of gender', keywords: ['pay', 'equal', 'wage'] },
    { title: 'Maternity Benefits', desc: 'Paid leave and health benefits during pregnancy', keywords: ['maternity', 'pregnancy', 'leave'] },
    { title: 'Dowry Prohibition', desc: 'Legal prohibition and penalties for dowry', keywords: ['dowry', 'marriage', 'law'] },
    { title: 'Widow Succession Rights', desc: 'Property succession and maintenance rights', keywords: ['widow', 'property', 'inheritance'] },
    { title: 'Child Custody Rights', desc: 'Mother rights in custody cases', keywords: ['custody', 'child', 'mother'] },
    { title: 'Women Legal Aid', desc: 'Free legal assistance for women in need', keywords: ['legal', 'aid', 'women'] },
    { title: 'Female Education Rights', desc: 'Protection of girls right to education', keywords: ['education', 'girls', 'school'] },
    { title: 'Gender-Based Violence', desc: 'Protection from gender-based violence and discrimination', keywords: ['violence', 'gender', 'discrimination'] }
  ],
  'Cyber & Digital Rights': [
    { title: 'Online Fraud Prevention', desc: 'Protection from online payment and UPI fraud', keywords: ['fraud', 'online', 'upi'] },
    { title: 'Data Privacy Protection', desc: 'Right to privacy of personal data with consent', keywords: ['privacy', 'data', 'consent'] },
    { title: 'Cyberbullying Legal Recourse', desc: 'Legal action against online harassment', keywords: ['cyberbullying', 'harassment', 'online'] },
    { title: 'Identity Theft Protection', desc: 'Protection from identity theft and recovery', keywords: ['identity', 'theft', 'fraud'] },
    { title: 'Phishing Scam Protection', desc: 'Defense against phishing and company liability', keywords: ['phishing', 'scam', 'security'] },
    { title: 'Copyright Digital Protection', desc: 'Copyright protection for digital content', keywords: ['copyright', 'digital', 'piracy'] },
    { title: 'Right to be Forgotten', desc: 'Request removal of personal data from internet', keywords: ['forgotten', 'data', 'removal'] },
    { title: 'Online Privacy Laws', desc: 'Comprehensive online privacy regulations', keywords: ['privacy', 'online', 'laws'] },
    { title: 'Website Accessibility Rights', desc: 'Right to access websites for people with disabilities', keywords: ['accessibility', 'website', 'disability'] },
    { title: 'Deepfake Protection', desc: 'Legal protection against deepfakes and non-consensual media', keywords: ['deepfake', 'protection', 'media'] }
  ],
  'Consumer Rights': [
    { title: 'Product Quality Standards', desc: 'Consumer right to safe and quality products', keywords: ['product', 'quality', 'safety'] },
    { title: 'Refund and Exchange', desc: 'Right to return defective products for refund', keywords: ['refund', 'return', 'exchange'] },
    { title: 'False Advertisement', desc: 'Protection from misleading advertisements', keywords: ['advertisement', 'false', 'misleading'] },
    { title: 'Warranty Claims', desc: 'Right to claim warranty for defective products', keywords: ['warranty', 'claim', 'defective'] },
    { title: 'Price Transparency', desc: 'Right to transparent pricing and fair marking', keywords: ['price', 'transparent', 'MRP'] },
    { title: 'Medical Device Safety', desc: 'Safety standards for medicines and medical devices', keywords: ['medicine', 'device', 'safety'] },
    { title: 'Food Safety Standards', desc: 'Right to safe and healthy food products', keywords: ['food', 'safety', 'health'] },
    { title: 'Consumer Grievance Redressal', desc: 'Complaint procedures through consumer courts', keywords: ['grievance', 'complaint', 'court'] },
    { title: 'Packaged Food Labeling', desc: 'Right to complete information on food labels', keywords: ['label', 'food', 'information'] },
    { title: 'Service Quality Standards', desc: 'Quality standards for services like telecom, electricity', keywords: ['service', 'quality', 'standards'] }
  ],
  'Employment Rights': [
    { title: 'Minimum Wage Protection', desc: 'Right to minimum wage as per law', keywords: ['wage', 'minimum', 'salary'] },
    { title: 'Working Hours Regulation', desc: 'Limited working hours with overtime compensation', keywords: ['hours', 'overtime', 'work'] },
    { title: 'Leave and Paid Time Off', desc: 'Right to sick, casual and annual leave', keywords: ['leave', 'vacation', 'time off'] },
    { title: 'Workplace Safety', desc: 'Safe working conditions and accident compensation', keywords: ['safety', 'accident', 'workplace'] },
    { title: 'Gratuity and Pension', desc: 'Right to gratuity and retirement benefits', keywords: ['gratuity', 'pension', 'retirement'] },
    { title: 'Union Rights', desc: 'Right to form unions and collective bargaining', keywords: ['union', 'strike', 'bargaining'] },
    { title: 'Non-Discrimination at Work', desc: 'Protection from workplace discrimination', keywords: ['discrimination', 'equality', 'work'] },
    { title: 'Apprenticeship Rights', desc: 'Fair wages and conditions for apprentices', keywords: ['apprentice', 'training', 'wage'] },
    { title: 'Bonded Labor Prohibition', desc: 'Protection from exploitative bonded labor', keywords: ['bonded', 'labor', 'exploitation'] },
    { title: 'Workplace Harassment Policy', desc: 'Non-discrimination and harassment policies at work', keywords: ['harassment', 'workplace', 'policy'] }
  ],
  'Child Protection Rights': [
    { title: 'Child Labor Prohibition', desc: 'Legal ban on child labor and exploitation', keywords: ['child labor', 'prohibition', 'protection'] },
    { title: 'Right to Education', desc: 'Free education up to age 14 for all children', keywords: ['education', 'school', 'access'] },
    { title: 'Anti-Ragging Laws', desc: 'Prohibition of ragging and bullying in schools', keywords: ['ragging', 'bullying', 'school'] },
    { title: 'Child Marriage Prevention', desc: 'Legal ban and rehabilitation for early marriage', keywords: ['marriage', 'child', 'prevention'] },
    { title: 'Sexual Abuse Protection', desc: 'Protection from sexual abuse with investigations', keywords: ['abuse', 'child', 'sexual'] },
    { title: 'Child Nutrition Rights', desc: 'Right to nutrition and health programs for children', keywords: ['nutrition', 'health', 'children'] },
    { title: 'Child Custody Laws', desc: 'Child welfare focus in custody disputes', keywords: ['custody', 'child', 'welfare'] },
    { title: 'Juvenile Justice System', desc: 'Special legal procedures for child offenders', keywords: ['juvenile', 'justice', 'child'] },
    { title: 'Street Children Protection', desc: 'Rehabilitation and care for homeless children', keywords: ['street children', 'homeless', 'care'] },
    { title: 'Child Adoption Laws', desc: 'Legal procedures and rights in child adoption', keywords: ['adoption', 'child', 'legal'] }
  ],
  'Senior Citizen Rights': [
    { title: 'Maintenance and Care', desc: 'Right to financial support from family', keywords: ['maintenance', 'care', 'family'] },
    { title: 'Elder Abuse Protection', desc: 'Protection from physical and financial abuse', keywords: ['abuse', 'elder', 'protection'] },
    { title: 'Pension and Benefits', desc: 'Old age pension and social security benefits', keywords: ['pension', 'benefits', 'elderly'] },
    { title: 'Healthcare for Seniors', desc: 'Healthcare access and medical benefits', keywords: ['healthcare', 'medical', 'elderly'] },
    { title: 'Property Rights of Elderly', desc: 'Protection of property from misuse by family', keywords: ['property', 'elderly', 'protection'] },
    { title: 'Senior Citizen Harassment', desc: 'Legal recourse against harassment of elderly', keywords: ['harassment', 'elderly', 'protection'] },
    { title: 'Shelter for Homeless Elderly', desc: 'Government shelters and care homes', keywords: ['shelter', 'care', 'elderly'] },
    { title: 'Will and Succession', desc: 'Legal rights in will making and succession', keywords: ['will', 'succession', 'property'] },
    { title: 'Nursing Home Regulations', desc: 'Standards and regulations for care homes', keywords: ['nursing', 'home', 'standards'] },
    { title: 'Senior Citizen Cards Benefits', desc: 'Benefits and discounts for senior citizens', keywords: ['card', 'benefits', 'discounts'] }
  ],
  'Constitutional Rights': [
    { title: 'Freedom of Speech', desc: 'Right to express opinions and dissent', keywords: ['freedom', 'speech', 'expression'] },
    { title: 'Right to Information', desc: 'Access to government information through RTI', keywords: ['RTI', 'information', 'government'] },
    { title: 'Right Against Arrest', desc: 'Protection from unlawful arrest and detention', keywords: ['arrest', 'detention', 'bail'] },
    { title: 'Equality Before Law', desc: 'Equal treatment regardless of status', keywords: ['equality', 'discrimination', 'law'] },
    { title: 'Freedom of Religion', desc: 'Right to practice any religion peacefully', keywords: ['religion', 'freedom', 'practice'] },
    { title: 'Right to Assembly', desc: 'Right to peaceful assembly and protest', keywords: ['assembly', 'protest', 'meeting'] },
    { title: 'Legal Representation', desc: 'Right to legal counsel and fair trial', keywords: ['legal', 'counsel', 'trial'] },
    { title: 'Bail Rights', desc: 'Right to bail in criminal proceedings', keywords: ['bail', 'release', 'court'] },
    { title: 'Compensation for Wrongful Conviction', desc: 'Compensation for innocent person convicted', keywords: ['compensation', 'conviction', 'innocent'] },
    { title: 'Privacy Rights', desc: 'Right to privacy and freedom from surveillance', keywords: ['privacy', 'surveillance', 'freedom'] }
  ],
  'Environmental Rights': [
    { title: 'Clean Air Rights', desc: 'Right to clean unpolluted air', keywords: ['air', 'pollution', 'clean'] },
    { title: 'Safe Drinking Water', desc: 'Access to clean drinking water', keywords: ['water', 'clean', 'safe'] },
    { title: 'Forest Protection', desc: 'Protection of forests and wildlife', keywords: ['forest', 'wildlife', 'conservation'] },
    { title: 'Pollution Control', desc: 'Action against industries causing pollution', keywords: ['pollution', 'industry', 'control'] },
    { title: 'Environmental Impact Assessment', desc: 'Legal requirement for environmental review', keywords: ['environment', 'impact', 'assessment'] },
    { title: 'Waste Management Rights', desc: 'Safe disposal of waste and pollution prevention', keywords: ['waste', 'management', 'disposal'] },
    { title: 'Climate Change Action', desc: 'Government responsibility for climate protection', keywords: ['climate', 'change', 'protection'] },
    { title: 'Land Degradation Prevention', desc: 'Protection against land degradation', keywords: ['land', 'degradation', 'protection'] },
    { title: 'Noise Pollution Control', desc: 'Limits on noise pollution from industries', keywords: ['noise', 'pollution', 'sound'] },
    { title: 'Green Space Rights', desc: 'Right to access public parks and green spaces', keywords: ['green', 'park', 'space'] }
  ]
};

// Generate articles for each category
let articles = [];
let id = 1;

Object.entries(articleTemplates).forEach(([category, templates]) => {
  // Generate 25-35 variations for each template
  templates.forEach((template, idx) => {
    for (let i = 0; i < 10; i++) {
      articles.push({
        id: id++,
        category,
        title: `${template.title} - ${['Case Study', 'Legal Overview', 'Prevention Guide', 'Complaint Process', 'Rights and Remedies', 'Important Facts', 'How to File', 'Success Stories', 'Documentation', 'FAQ'][i]}`,
        description: `${template.desc} - Comprehensive guide covering legal procedures, compensation, and remedies available`,
        keywords: [...template.keywords, 'legal', 'rights', 'protection', 'law'],
        image: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}-${Math.random().toString(36).substring(2, 15)}?w=400`,
        cases: [
          {
            caseTitle: `${category} Case #${i + 1}`,
            year: 2023 - Math.floor(Math.random() * 3),
            court: ['Supreme Court', 'High Court', 'Sessions Court', 'Labour Court'][Math.floor(Math.random() * 4)],
            summary: `Important ruling regarding ${template.title.toLowerCase()} with significant implications`
          }
        ]
      });
    }
  });
});

// Pad remaining articles to reach ~500
while (articles.length < 500) {
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  articles.push({
    id: id++,
    category: randomCategory,
    title: `Rights Article ${articles.length + 1}: Key Protections`,
    description: 'Important legal protection and statutory rights with multiple remedies available',
    keywords: ['legal', 'rights', 'protection', 'compensation', 'law'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    cases: [{
      caseTitle: 'Landmark Case',
      year: 2023,
      court: 'High Court',
      summary: 'Important ruling setting precedent for similar cases'
    }]
  });
}

const database = {
  user: [],
  articles: articles.slice(0, 470)
};

fs.writeFileSync('register.json', JSON.stringify(database, null, 2));
console.log(`Generated ${database.articles.length} articles`);
