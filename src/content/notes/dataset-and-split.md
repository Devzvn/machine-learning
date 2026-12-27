---
title: 数据集与划分：样本、特征、标签，以及训练、验证、测试
section: 数据与特征工程
order: 5
description: 先分出训练集，再谈统计和编码；验证集只调超参数，测试集只做最终评估。
published: true
---

第 4 篇用 10 名学生的学习时长走完了一次最小训练。从这一篇开始，数据换成后面会反复使用的真实表格。先把表里的对象认清，再把样本切成职责不同的几份。均值、方差、类别集合和目标统计量，都要等训练集划出来之后才能估计。

心脏病表和广告表可从本站下载：

- [`/data/machine-learning/heart_disease.csv`](/data/machine-learning/heart_disease.csv)
- [`/data/machine-learning/advertising.csv`](/data/machine-learning/advertising.csv)

下载后放到脚本同一目录，正文按 `heart_disease.csv` 和 `advertising.csv` 读取。

## 一张表里有哪些对象

监督学习处理的通常是一张表。每一行是一个**样本**，每一列是一个**特征**，许多行组成**数据集**。要预测的那一列叫**标签**，也叫目标值。

心脏病表里，一行是一名受检者。年龄、血压、胸痛类型等 13 列是特征，最后一列“是否患有心脏病”是标签。标签只有 0 和 1，所以这是二分类任务。广告表里，一行是一次市场投放记录。电视、广播、报纸的投放额是特征，销售额是标签。销售额是连续值，所以这是回归任务。

先把心脏病表读进来，看形状、列名和前几行。

```python
import pandas as pd

heart_raw = pd.read_csv("heart_disease.csv")
print("shape", heart_raw.shape)  # 第一个数是样本数，第二个数是列数
print("columns", list(heart_raw.columns))
print(heart_raw.head(3).to_string(index=False))
print("label_raw", heart_raw["是否患有心脏病"].value_counts().to_dict())
```

<div class="run-result">
<p>运行结果</p>
<pre><code>shape (1025, 14)
columns ['年龄', '性别', '胸痛类型', '静息血压', '胆固醇', '空腹血糖', '静息心电图结果', '最大心率', '运动性心绞痛', '运动后的ST下降', '峰值ST段的斜率', '主血管数量', '地中海贫血', '是否患有心脏病']
 年龄  性别  胸痛类型  静息血压  胆固醇  空腹血糖  静息心电图结果  最大心率  运动性心绞痛  运动后的ST下降  峰值ST段的斜率  主血管数量  地中海贫血  是否患有心脏病
 52   1     0   125  212     0        1   168       0       1.0         2      2      3        0
 53   1     0   140  203     1        0   155       1       3.1         0      0      3        0
 70   1     0   145  174     0        1   125       1       2.6         0      0      3        0
label_raw {1: 526, 0: 499}</code></pre>
</div>

![心脏病表的字段、行数和前几行样本](/imgs/machine-learning/img_033.png)

原始表有 1025 行、14 列。前 13 列进入特征矩阵，最后一列单独拿出来当标签。`shape` 的第一个数是样本数，第二个数是列数。后面写 `X` 时，习惯保留二维：行是样本，列是特征。

各列含义如下，后面清洗、编码和 KNN 案例都会用到同一套口径。

| 列名 | 含义 |
| --- | --- |
| 年龄 | 连续值 |
| 性别 | 0 女，1 男 |
| 胸痛类型 | 0 典型心绞痛，1 非典型心绞痛，2 非心绞痛，3 无症状 |
| 静息血压 | 连续值，单位 mmHg |
| 胆固醇 | 连续值，单位 mg/dl |
| 空腹血糖 | 1 表示大于 120 mg/dl，0 表示小于等于 120 mg/dl |
| 静息心电图结果 | 0 正常，1 ST-T 异常，2 可能左心室肥大 |
| 最大心率 | 连续值 |
| 运动性心绞痛 | 1 有，0 无 |
| 运动后的 ST 下降 | 连续值 |
| 峰值 ST 段的斜率 | 0 向上，1 水平，2 向下 |
| 主血管数量 | 常见口径写 0 到 3；这份表里还能看到取值 4 |
| 地中海贫血 | 取值为 0、1、2、3。常见口径把 1 视为正常、2 为固定缺陷、3 为可逆缺陷；0 多为缺失或未标注 |
| 是否患有心脏病 | 标签，0 否，1 是 |

广告表也先读进来。它的第一列没有名字，pandas 会把它标成 `Unnamed: 0`，内容只是行号。行号对预测销售额没有业务含义，读取后要丢掉。

```python
import pandas as pd

ads_raw = pd.read_csv("advertising.csv")
print("raw_columns", list(ads_raw.columns))
ads = ads_raw.drop(ads_raw.columns[0], axis=1).dropna()  # 第一列只是行号，不能当特征
print("shape", ads.shape)
print(ads.head(3).to_string(index=False))
```

<div class="run-result">
<p>运行结果</p>
<pre><code>raw_columns ['Unnamed: 0', 'TV', 'Radio', 'Newspaper', 'Sales']
shape (200, 4)
   TV  Radio  Newspaper  Sales
230.1   37.8       69.2   22.1
 44.5   39.3       45.1   10.4
 17.2   45.9       69.3    9.3</code></pre>
</div>

丢掉序号列之后，广告表剩 200 行、4 列。`TV`、`Radio`、`Newspaper` 是三个投放渠道的特征，`Sales` 是标签。第 7 篇和第 10 篇会继续用这张表看特征和销售额的关系。

## 为什么必须先划分

第 4 篇已经说过：如果用全部样本既训练又打分，模型等于在已经见过的题目上考试。正确顺序是先留出一部分样本，训练时不看它们。

划分之后，三份数据的职责要分开：

- **训练集**：用来估计模型参数，也用来估计预处理需要的统计量。均值、标准差、最小最大值、类别集合、目标编码用到的均值，都只能从这里算。
- **验证集**：用来比较超参数，例如 KNN 的邻居个数、树的深度、正则化强度。比较完可以回头改超参数，再在验证集上重评。
- **测试集**：只在最后报告一次成绩，模拟真正未见过的数据。测试分数出来之后，如果再按这个分数改模型，测试集就被用成了验证集。

数据很少时，常常不单独切验证集，改用交叉验证：在训练集内部反复切出验证折。第 15 篇再展开。无论怎么切，测试集都留在外面。

还有一条和划分绑在一起的纪律：先划分，再做会“看数据”的变换。如果先对全表做标准化，再切训练集和测试集，测试集的均值和方差已经漏进了训练。编码、填补缺失、按分位数截断异常值，也是同一类操作。第 6 篇和第 8 篇会把这件事写成代码。

```mermaid
flowchart TB
    Raw["原始表"] --> Clean["清洗：去重、类型、明显错误"]
    Clean --> Split["划分训练集 / 验证集 / 测试集"]
    Split --> Fit["只在训练集上估计统计量和编码"]
    Fit --> Train["用训练集拟合模型"]
    Train --> Val["用验证集或交叉验证调超参数"]
    Val --> Test["测试集只评估一次"]
```

清洗里有一类操作可以放在划分之前：删掉完全重复的行、丢掉明显无意义的序号列、把读进来的字符串改成数字。这些步骤改的是“这张表本身是什么”，并不从标签里偷信息。一旦某一步要用到均值、分位数或类别频率，就把它挪到划分之后，并且只在训练集上估计。

## 心脏病表要先去重，再划分

原始心脏病表有 1025 行，其中大量是完全相同的重复行。如果不删这些行就划分，同一条记录很可能同时出现在训练集和测试集里。模型在测试时等于又看见了训练时见过的那一行，分数会虚高。

```python
import pandas as pd
from sklearn.model_selection import train_test_split

heart_raw = pd.read_csv("heart_disease.csv")
heart = heart_raw.drop_duplicates().dropna()  # 先去重，避免同一行同时进入训练集和测试集
print("raw_rows", len(heart_raw))
print("dedup_shape", heart.shape)

X = heart.drop("是否患有心脏病", axis=1)  # 标签列拿掉后，剩下的才是特征
y = heart["是否患有心脏病"]
print("label_counts", y.value_counts().to_dict())

x_train, x_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=100, stratify=y  # 分层，保持两类比例
)
print("train", x_train.shape, "test", x_test.shape)
print("train_pos_rate", round(float(y_train.mean()), 4))
print("test_pos_rate", round(float(y_test.mean()), 4))
```

<div class="run-result">
<p>运行结果</p>
<pre><code>raw_rows 1025
dedup_shape (302, 14)
label_counts {1: 164, 0: 138}
train (211, 13) test (91, 13)
train_pos_rate 0.545
test_pos_rate 0.5385</code></pre>
</div>

去重后只剩 302 行。患病 164 人，未患病 138 人，两类并不完全对半。`X` 的形状是 `(302, 13)`，因为标签列已经拿掉。

`train_test_split` 同时切开特征和标签，保证每一行的对应关系不被打乱。几个参数的含义如下。

- `test_size=0.3`：大约 30% 的样本进测试集。302 的 30% 是 90.6，实际切出测试集 91 行、训练集 211 行。
- `random_state=100`：固定这次随机划分。别人按同一版本、同一种子重跑，才能得到同一组训练集和测试集。不固定种子时，分数会轻轻晃一下，无法对照正文。
- `stratify=y`：按标签分层抽样，让训练集和测试集里的患病比例都接近总体。这次训练集患病比例是 0.545，测试集是 0.5385，都在 0.54 附近。

分层在类别不平衡时尤其有用。如果某一类只占一成，随机划分有可能让测试集里这一类更少，甚至几乎抽不到。后面算召回率时，测试集里正类太少，分数会抖得很厉害。

同一份去重数据，如果关掉分层、仍用 `random_state=100`，比例会偏得更明显。

```python
import pandas as pd
from sklearn.model_selection import train_test_split

heart = pd.read_csv("heart_disease.csv").drop_duplicates().dropna()
X = heart.drop("是否患有心脏病", axis=1)
y = heart["是否患有心脏病"]
x_train, x_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=100  # 关掉分层，对照患病比例会偏多少
)
print("train_pos_rate", round(float(y_train.mean()), 4))
print("test_pos_rate", round(float(y_test.mean()), 4))
```

<div class="run-result">
<p>运行结果</p>
<pre><code>train_pos_rate 0.5166
test_pos_rate 0.6044</code></pre>
</div>

这次训练集患病比例掉到 0.5166，测试集升到 0.6044。两边看到的“患病率”已经不一样，后面比较模型时会把划分运气也算进分数。分类任务默认加上 `stratify=y`。回归任务没有类别比例可保持，不必写这个参数。

## 不去重时，测试分数会泄漏

把去重这一步拿掉，再用同样的划分和 $K=1$ 的近邻分类，可以直接看到泄漏有多大。这里只把现象跑出来，完整的心脏病 KNN 流程放到第 19 篇。

```python
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

raw = pd.read_csv("heart_disease.csv")  # 故意不去重，看泄漏有多大
X = raw.drop("是否患有心脏病", axis=1)
y = raw["是否患有心脏病"]
x_train, x_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=100, stratify=y
)
leak = KNeighborsClassifier(n_neighbors=1)
leak.fit(x_train, y_train)
print("raw_train", x_train.shape, "raw_test", x_test.shape)
print("leak_k1", round(float(leak.score(x_test, y_test)), 4))

train_keys = set(map(tuple, x_train.to_numpy()))
overlap = sum(tuple(row) in train_keys for row in x_test.to_numpy())  # 测试行能否在训练集里找到完全相同的特征
print("test_rows_seen_in_train", overlap, "of", len(x_test))
```

<div class="run-result">
<p>运行结果</p>
<pre><code>raw_train (717, 13) raw_test (308, 13)
leak_k1 0.9903
test_rows_seen_in_train 288 of 308</code></pre>
</div>

测试集 308 行里，有 288 行的特征在训练集里能找到完全相同的一行。$K=1$ 时，模型几乎是在查表：最近邻就是自己的副本，标签当然对得上。准确率 0.9903 看起来很好，其实是重复样本造成的泄漏。后面一律先 `drop_duplicates()`，再划分。去重之后，这张小表上更老实的准确率会落到 0.8 附近，第 19 篇再细看。

泄漏并不只来自重复行。下面这些做法也会把测试信息提前送进训练：

- 先在全表上计算均值、方差，再划分。
- 先在全表上做目标编码，再划分。某个类别的平均标签已经含有测试样本的答案。
- 看了测试分数之后改特征、改超参数，再测一次。
- 时间序列里用“当天全天均值”预测当天上午的结果。第 11 篇会单独写这种未来信息。

## 需要验证集时，怎样切三份

如果既要调超参数，又要留一份最终测试集，可以切两次。先留出 20% 做测试集，再从剩下的 80% 里拿出四分之一做验证集。这样三份大约是 60%、20%、20%。

```python
import pandas as pd
from sklearn.model_selection import train_test_split

heart = pd.read_csv("heart_disease.csv").drop_duplicates().dropna()
X = heart.drop("是否患有心脏病", axis=1)
y = heart["是否患有心脏病"]

x_tmp, x_test, y_tmp, y_test = train_test_split(
    X, y, test_size=0.2, random_state=100, stratify=y  # 先留出 20% 做测试集
)
x_train, x_val, y_train, y_val = train_test_split(
    x_tmp, y_tmp, test_size=0.25, random_state=100, stratify=y_tmp  # 剩下 80% 再拿出四分之一做验证集
)
print("train", x_train.shape, "val", x_val.shape, "test", x_test.shape)
```

<div class="run-result">
<p>运行结果</p>
<pre><code>train (180, 13) val (61, 13) test (61, 13)</code></pre>
</div>

第二次划分必须写 `stratify=y_tmp`，因为此时手里的标签已经是第一次剩下的那部分。验证集 61 行，只适合比较少数几个超参数。样本再少时，验证集自己也会抖，更稳妥的做法是：测试集仍然单独留出，训练集内部改用分层交叉验证。第 15 篇用心脏病数据做过这件事。

无论切两份还是三份，测试集从划出的那一刻起就封存。特征工程、填补、缩放、编码，都先在训练集上 `fit`，再去 `transform` 验证集和测试集。

## 划分时容易忽略的几件事

**特征和标签要一起切。** 只切 `X`、忘了切 `y`，后面会对不上行。`train_test_split(X, y, ...)` 会按同一组下标切开两者。

**分类任务写上分层。** 不写 `stratify=y` 时，小样本上的类别比例容易偏。回归任务保持随机划分即可。

**时间顺序不能打乱。** 用过去预测未来时，测试集应当是时间上更晚的一段。随机打乱会让模型看见“未来”的样本。本专栏后面的表格案例都是横截面数据，可以随机划分；第 11 篇构造时间特征时，会再强调窗口只能看过去。

**先确认一行代表什么。** 心脏病表一行是一名受检者。如果原始记录是同一人的多次检查，去重规则就要改成“按患者去重”，避免同一个人同时出现在训练集和测试集。这份公开表没有患者编号，只能按整行是否完全相同来去重。

**环境和种子要一起固定。** `random_state=100` 只保证同一套库版本下划分可复现。换了 scikit-learn 的大版本，同样的种子也可能切出不同下标。对照运行结果前，先核对版本。

## 后面从哪里继续

这一篇把样本、特征、标签，以及训练集、验证集、测试集的职责分开了。心脏病表去重后按 7:3 分层划分，得到训练集 `(211, 13)`、测试集 `(91, 13)`。下一篇处理表里的脏数据：重复行、缺失值、异常值和类型错误。清洗时仍然遵守同一条顺序：会看统计量的步骤，放到划分之后。
