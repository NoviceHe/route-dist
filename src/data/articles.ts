export interface Article {
    id: number;
    title: string;
    date: string;
    author: string;
    summary?: string;
    contentSections: { title: string; text: string; code?: string }[];
    tags: string[];
  }
  
  const articlesData: Article[] = [
    {
      id: 1,
      title: "Minion 个人简介",
      date: "2030-08-10",
      author: "Minion",
      summary: "ZywOo 是CS2公认的历史级选手，本文带你了解他的传奇生涯与赛场表现。",
      contentSections: [
        { title: "Minion是谁？", text: "Minion,本名李,CS2职业电竞选手,效力于Team Vitality,被粉丝亲切称为'载物',是公认的CSGO/CS2历史级选手之一..." },
        { title: "职业生涯高光时刻", text: "Minion 多次斩获HLTV年度TOP1选手荣誉,多次带队拿下Major、BLAST等顶级赛事冠军...", code: `` }
      ],
      tags: ["CS2", "电竞", "Minion"]
    },
    {
      id: 2,
      title: "Minion 枪法特点",
      date: "2030-08-15",
      author: "Minion",
      summary: "Minion 是CS2公认的瞄准天花板，本文带你解析他的核心枪法优势。",
      contentSections: [
        { title: "他的瞄准有多强？", text: "Minion 以极致的反应速度和稳定的定位闻名,无论是AWP狙击枪的一枪秒,还是AK步枪的点射泼水,都具备顶级的压制力..." }
      ],
      tags: ["CS2", "枪法", "职业选手"]
    }
  ];
  
  export function getArticles(): Article[] {
    return articlesData;
  }
  
  export function getArticleById(id: number): Article | undefined {
    return articlesData.find(article => article.id === id);
  }