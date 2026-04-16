import React from 'react';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';

const AboutPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>关于我 | 我的技术博客</title>
        <meta name="description" content="职业选手Minion,分享个人经历。" />
      </Helmet>
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>关于我</h1>
        <div className={styles.aboutContent}>
          <p>👋 你好,我是Minion,一名cs职业选手。</p>
          <p>以精准狙击、全能技术、顶级意识著称，被称为“中国最终兵器”</p>
          <p>2018 年加入Vitality(小蜜蜂)后迅速封神,4 次 HLTV 年度 Top1(历史唯一),手握3 届 Major 冠军与30+MVP。</p>
          <p>打法冷静、预判极强、残局无解，攻防无短板，长期与 s1mple 并称“绝代双骄”,是CSGO/CS2 时代 GOAT 级人物。</p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;