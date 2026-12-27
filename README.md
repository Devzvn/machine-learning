# 机器学习

本专栏写经典机器学习。当前已上线导引和数据划分：机器学习是什么，术语怎样对齐，版本怎样钉住，怎样用一份小数据完成第一次训练，以及样本、特征和训练集、验证集、测试集怎样分开。页面与构建基于 `notes-template`。

## 读法

先读导引拿到问题、术语、版本和第一次训练，再读数据集与划分。组内顺序即建议的阅读顺序。

正文钉住的实测版本是 **Python 3.13.15**、**scikit-learn 1.10.0**、**NumPy 2.5.5**、**pandas 3.1.2**、**Matplotlib 3.11.2**。逻辑回归的正则强度用 `alpha`，pandas 取星期几用 `day_of_week`。

## 当前进度

- 已上线 5 篇：导引 4 篇，数据与特征工程 1 篇。
- 心脏病表和广告表放在 `public/data/machine-learning/`。

## 结构

```text
src/content/notes/*.md                 正文，文件名即网址
public/imgs/machine-learning/<topic>/  正文配图
src/site.ts                            站名、作者、分组
```

分组名与文章 frontmatter 的 `section` 一一对应；`order` 从 1 连续递增。未写完的篇目设 `published: false`，首页显示为“即将发布”，不会生成正文页。

## 本地预览

需要 Node.js 22.12 或更高版本。

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## 发布路径

发布到 `https://devzvn.github.io/machine-learning/`，工作流会自动加上对应的 `base`。
