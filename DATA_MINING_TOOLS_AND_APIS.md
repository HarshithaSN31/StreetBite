# Data Mining Tools and Techniques — Comprehensive API Specification

This document provides the exact language runtimes, package names, import statements, and code examples for each of the tools and APIs mapped to the 11 data mining techniques.

---

## Tool & Environment Breakdown

| Tool / Framework | Native Language | Primary Package / Module | Installation / Environment |
| :--- | :--- | :--- | :--- |
| **Shogun** | C++ / Python | `shogun` (`shogun.classifier`, `shogun.structure`) | `conda install -c conda-forge shogun` |
| **Scikit-Learn** | Python | `sklearn` | `pip install scikit-learn` |
| **MLPY** | C / Python | `mlpy` (`mlpy.LibLinear`, `mlpy.MultiClassSVM`) | Python 2.7 / Cython source build |
| **Nieme** | C++ | C++ CLI / C++ API (`nieme`) | CMake build from source |
| **Dlib** | C++ / Python | `dlib` | `pip install dlib` / C++ headers |
| **Weka** | Java | `weka.jar` (`weka.classifiers`, `weka.gui`) | Java 8+ / `weka.jar` |
| **Java Machine Learning (Java-ML)** | Java | `javaml.jar` (`net.sf.javaml`) | Java 8+ / `javaml.jar` |
| **Torch 3 / Torch 7** | Lua / C | `torch`, `nn`, `qtlua` | LuaJIT / Torch7 distro |
| **PyBrain** | Python | `pybrain` (`pybrain.structure`, `pybrain.tools`) | `pip install pybrain` (Python 2.7) |
| **PyML** | Python | `pyml` (`pyml.classifiers`, `pyml.regression`) | Python 2.7 / source build |
| **Orange** | Python / C++ | `Orange` (`Orange.preprocess`, `Orange.canvas`) | `pip install orange3` |
| **Kernlab** | R | `kernlab` (`ksvm`, `gausspr`) | R: `install.packages("kernlab")` |

---

## Complete API Usage by Technique

### 1. Multitask Learning
* **Shogun:**
  ```python
  import shogun as sg
  from shogun import MultitaskKernel, MultitaskClusteredClassifier, RealFeatures, BinaryLabels
  
  # API call:
  features = sg.create_features(X)
  labels = sg.create_labels(y)
  kernel = sg.create_kernel("CombinedKernel")
  clf = sg.create_machine("MultitaskClusteredClassifier")
  clf.train(features)
  ```

---

### 2. Semi-Supervised Learning
* **Scikit-Learn:**
  ```python
  from sklearn.semi_supervised import LabelPropagation, LabelSpreading, SelfTrainingClassifier
  from sklearn.ensemble import RandomForestClassifier

  # API call:
  model = LabelPropagation(kernel='rbf', gamma=0.5)
  model.fit(X_train, y_train_with_unlabeled_as_minus_one)
  predictions = model.predict(X_test)
  ```

---

### 3. Large Scale Learning
* **MLPY:**
  ```python
  import mlpy
  # API call:
  linear_svm = mlpy.LibLinear(solver_type='l2r_l2loss_svc_dual', C=1.0)
  linear_svm.learn(X_train, y_train)
  ```
* **Nieme:**
  ```cpp
  // Native C++ API
  #include <nieme/linear_sgd.hpp>
  nieme::LinearSGDClassifier model(learning_rate, regularization);
  model.train_stream(data_stream);
  ```
* **Dlib:**
  ```python
  import dlib
  # API call:
  trainer = dlib.svm_c_linear_trainer()
  trainer.c = 10.0
  decision_func = trainer.train(samples, labels)
  ```
* **Shogun:**
  ```python
  import shogun as sg
  ocas = sg.create_machine("SVMOcas")
  ocas.set_C(1.0, 1.0)
  ocas.train(features)
  ```

---

### 4. Test Framework
* **Dlib & Shogun:**
  ```python
  # Dlib cross-validation API:
  cv_results = dlib.cross_validate_trainer(trainer, samples, labels, folds=5)
  
  # Shogun evaluation API:
  from shogun import CrossValidation, ContingencyTableEvaluation
  cv = CrossValidation(clf, features, labels, 5)
  result = cv.evaluate()
  ```
* **Weka & Nieme:**
  ```java
  // Weka Java API:
  import weka.classifiers.Evaluation;
  import weka.core.Instances;
  Evaluation eval = new Evaluation(dataset);
  eval.crossValidateModel(classifier, dataset, 10, new java.util.Random(1));
  System.out.println(eval.toSummaryString());
  ```
* **Scikit-Learn:**
  ```python
  from sklearn.model_selection import cross_val_score, KFold, GridSearchCV
  from sklearn.metrics import classification_report, confusion_matrix
  scores = cross_val_score(estimator, X, y, cv=5)
  ```
* **Java Machine Learning (Java-ML):**
  ```java
  import net.sf.javaml.classification.evaluation.CrossValidation;
  CrossValidation cv = new CrossValidation(classifier);
  Map<Object, PerformanceMeasure> pm = cv.crossValidation(dataset, 5);
  ```

---

### 5. Graphical Models & Visualization
* **Scikit-Learn:**
  ```python
  from sklearn.manifold import TSNE
  from sklearn.tree import plot_tree
  import matplotlib.pyplot as plt
  X_embedded = TSNE(n_components=2).fit_transform(X)
  ```
* **Torch 3:**
  ```lua
  -- Torch 3 neural network graphical visualization
  require 'nn'
  model = nn.Sequential()
  model:add(nn.Linear(10, 2))
  ```
* **PyBrain & PyML:**
  ```python
  # PyBrain network structure
  from pybrain.tools.shortcuts import buildNetwork
  net = buildNetwork(2, 3, 1)
  
  # PyML feature space plots
  from PyML import *
  data = VectorDataSet(X, L=y)
  ```
* **Orange:**
  ```python
  import Orange
  # Visual workflow Canvas
  from Orange.widgets.visualize.owscatterplot import OWScatterPlot
  ```
* **Nieme & Weka:**
  ```java
  // Weka GUI Visualizer:
  import weka.gui.visualize.ThresholdVisualizePanel;
  import weka.gui.treevisualizer.TreeVisualizer;
  ```

---

### 6. Regression
* **Java Machine Learning (Java-ML):**
  ```java
  import net.sf.javaml.tools.weka.WekaClassifier;
  // Wraps regression models
  ```
* **PyML & Orange:**
  ```python
  # PyML:
  from PyML.classifiers.ridge import RidgeRegression
  # Orange:
  from Orange.regression import LinearRegression, RidgeRegression
  reg = LinearRegression()
  model = reg(data_table)
  ```
* **Nieme & Dlib:**
  ```python
  # Dlib SVR:
  import dlib
  trainer = dlib.svr_trainer()
  ```
* **Kernlab & Weka:**
  ```r
  # Kernlab in R:
  library(kernlab)
  model <- ksvm(y ~ ., data=train_data, type="eps-svr", kernel="rbfdot")
  ```
  ```java
  // Weka SMOreg:
  import weka.classifiers.functions.SMOreg;
  SMOreg regressor = new SMOreg();
  regressor.buildClassifier(instances);
  ```
* **Shogun & Torch 3:**
  ```python
  # Shogun LibSVR:
  svr = sg.create_machine("LibSVR")
  ```
* **Scikit-Learn:**
  ```python
  from sklearn.linear_model import Ridge, Lasso, ElasticNet
  from sklearn.svm import SVR
  ```
* **PyBrain:**
  ```python
  from pybrain.structure import LinearLayer
  from pybrain.supervised.trainers import BackpropTrainer
  ```

---

### 7. Structured Output Learning
* **Nieme:** Sequence tagging via structured perceptron and Viterbi parsing.
* **Shogun:**
  ```python
  from shogun import StructuredSVM, HMSVMModel
  # Sequence labeling with Hidden Markov Support Vector Machines
  ```

---

### 8. Preprocessing
* **Nieme & Shogun:** `shogun.preprocessor.StandardScaler`, `Normalizer`.
* **Java-ML:** `net.sf.javaml.filter.NormalizeMean`, `Discretize`.
* **Orange & PyML:** `Orange.preprocess.Scale`, `Orange.preprocess.Impute`.
* **Dlib & Kernlab:** `dlib.vector_normalizer`, R: `kernlab::kpca()`.
* **Weka:** `weka.filters.unsupervised.attribute.Standardize`, `Normalize`.

---

### 9. Multi-Class Classification
* **Scikit-Learn:** `OneVsRestClassifier`, `LogisticRegression(multi_class='multinomial')`.
* **PyBrain & Torch 3:** `pybrain.structure.modules.SoftmaxLayer`, Lua: `nn.LogSoftMax()`.
* **MLPY & PyML:** `mlpy.MultiClassSVM`, `PyML.classifiers.multi.OneAgainstRest`.
* **Java-ML:** `net.sf.javaml.classification.KNearestNeighbors`.
* **Nieme & Kernlab:** `kernlab::ksvm(type="C-svc")`.
* **Weka & Shogun:** `weka.classifiers.meta.MultiClassClassifier`, `shogun.classifier.multiclass.MulticlassSVM`.

---

### 10. One-Class Classification
* **PyML & Scikit-Learn:** `pyml.classifiers.OneClassSVM`, `sklearn.svm.OneClassSVM`.
* **Dlib & Kernlab:** `dlib.one_class_svm_trainer()`, `kernlab::ksvm(type="one-svc")`.
* **Weka & Shogun:** `weka.classifiers.meta.OneClassClassifier`, `shogun.classifier.svm.LibOneClass`.

---

### 11. Graphical User Interface (GUI)
* **Weka & Dlib:** `weka.gui.GUIChooser` (Explorer, Experimenter, KnowledgeFlow), `dlib.image_window`.
* **Nieme & Orange:** **Orange Canvas** (`orange-canvas`), Nieme Workbench UI.
* **PyBrain & Torch 7:** Torch7 `qtlua` window display, PyBrain RL visualizers.
