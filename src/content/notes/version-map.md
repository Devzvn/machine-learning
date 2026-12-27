---
title: 版本地图：Python 3.13、scikit-learn 1.10 与科学计算栈
section: 导引
order: 3
description: 钉住本专栏能一起跑通的 Python、NumPy、pandas、Matplotlib 与 scikit-learn 版本。
published: true
---

前两篇铺好了问题和术语。这一篇建立版本坐标：后面每一段代码、每一个运行结果，都以这里的版本为准。

## 本专栏钉住的版本

实测环境如下。

| 组件 | 版本 | 作用 |
| --- | --- | --- |
| Python | 3.13.15 | 运行代码的解释器 |
| NumPy | 2.5.5 | 数组、线性代数、随机数 |
| pandas | 3.1.2 | 表格读取、清洗、分组 |
| Matplotlib | 3.11.2 | 画散点、曲线和评估图 |
| scikit-learn | 1.10.0 | 预处理、模型、评估、流水线 |
| SciPy | 1.18.1 | scikit-learn 的依赖 |
| joblib | 1.6.0 | 保存和加载模型 |

核对版本时，不要只看“装过 sklearn”。直接打印：

```python
import sys
import numpy
import pandas
import matplotlib
import sklearn

# 直接打印当前环境的版本，不要只看“装过 sklearn”
print(sys.version.split()[0])
print("numpy", numpy.__version__)
print("pandas", pandas.__version__)
print("matplotlib", matplotlib.__version__)
print("sklearn", sklearn.__version__)
```

<div class="run-result">
<p>运行结果</p>
<pre><code>3.13.15
numpy 2.5.5
pandas 3.1.2
matplotlib 3.11.2
sklearn 1.10.0</code></pre>
</div>

scikit-learn 1.10.0 发布于 2026 年 12 月，支持 Python 3.12 到 3.15。实测环境是 3.13.15，落在这个范围内。

## 为什么要钉版本

机器学习库的默认值和参数名会变。同一段代码，在 1.5 和 1.10 上可能都能跑，但结果或警告不一样；有的参数会直接报错。本专栏不混用多套 API。读者如果使用其他版本，先核对自己的版本，再决定要不要改代码。

1.10 里和本专栏直接相关的变化有这些。

**逻辑回归的正则强度用 `alpha`。** `alpha` 越大，惩罚越重；`alpha=0` 表示不加正则。正文一律写 `alpha`。

**逻辑回归用 `l1_ratio` 表示惩罚类型。** `0` 是 L2，`1` 是 L1，中间值是弹性网络。多分类默认优化多项损失，也就是 Softmax。若要一对多，用 `OneVsRestClassifier` 包一层。

**决策树和随机森林开始接受类别特征。** `DecisionTreeClassifier` 和 `RandomForestClassifier` 增加了 `categorical_features`。本专栏仍先讲清楚编码，因为线性模型、KNN、SVM 仍然需要把类别变成数字；树模型的原生类别支持放到决策树实践一篇对照。

**pandas 3.1 里取星期几用 `day_of_week`。** 特征构造一篇按这个名字写。

## 安装

建议单独建一个虚拟环境，避免和系统里其他项目抢依赖。下面的命令在 Windows 的 PowerShell 里执行，其他系统把激活脚本换成对应路径即可。

```bash
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -U pip
.\.venv\Scripts\python.exe -m pip install scikit-learn==1.10.0 numpy==2.5.5 pandas==3.1.2 matplotlib==3.11.2
```

装完后，用上一节的打印命令核对。版本对不上时，先不要怀疑算法，先把环境对齐。运行结果和库版本绑在一起，换一个小版本，浮点数的最后几位都可能不同。

## 本专栏用到的数据

后面案例会反复用到两份小表，已经放在本站：

- 心脏病数据：[`/data/machine-learning/heart_disease.csv`](/data/machine-learning/heart_disease.csv)
- 广告投放数据：[`/data/machine-learning/advertising.csv`](/data/machine-learning/advertising.csv)

把它们下载到脚本同一目录后，就可以按正文代码读取。手写数字案例改用 scikit-learn 自带的 `load_digits`，不必再下载一份很大的像素表。28×28 数字图和这里的 8×8 数字图不是同一份数据，分数不能直接对比。

广告表的第一列是没有名字的序号，读取后要丢掉。心脏病表有大量重复行，建模前要先去重。这两件事分别在第 5 篇和第 6 篇展开。

下一篇用一份很小的学习时长数据，把“读入、划分、拟合、预测、评估”完整跑通。后面各篇都默认你已经能在这个环境里执行代码。
