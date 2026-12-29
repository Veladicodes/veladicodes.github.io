const recordings=[
 {
  "id": "normal_001",
  "query": "What is machine learning?",
  "ms": [
   0.996,
   0.124
  ],
  "total": 1.277,
  "match": true
 },
 {
  "id": "normal_002",
  "query": "Explain neural networks and deep learning",
  "ms": [
   0.128,
   0.038
  ],
  "total": 0.245,
  "match": true
 },
 {
  "id": "normal_003",
  "query": "How does artificial intelligence impact healthcare?",
  "ms": [
   0.072,
   112.897,
   0.154
  ],
  "total": 113.322,
  "match": true
 },
 {
  "id": "normal_004",
  "query": "What are the main types of machine learning algorithms?",
  "ms": [
   0.146,
   129.246,
   0.545,
   0.101
  ],
  "total": 130.401,
  "match": true
 },
 {
  "id": "normal_005",
  "query": "Describe the steps in a machine learning pipeline",
  "ms": [
   0.121,
   129.942,
   0.328,
   0.106
  ],
  "total": 130.762,
  "match": true
 },
 {
  "id": "ambiguous_001",
  "query": "How does learning work?",
  "ms": [
   0.099,
   118.431,
   0.121
  ],
  "total": 118.877,
  "match": true
 },
 {
  "id": "ambiguous_002",
  "query": "Explain the model",
  "ms": [
   0.088,
   0.039
  ],
  "total": 0.222,
  "match": true
 },
 {
  "id": "ambiguous_003",
  "query": "What is the difference?",
  "ms": [
   0.062,
   0.042
  ],
  "total": 0.189,
  "match": true
 },
 {
  "id": "ambiguous_004",
  "query": "Compare A and B in the context of their uses",
  "ms": [
   0.088,
   231.842,
   0.266,
   0.094
  ],
  "total": 232.528,
  "match": true
 },
 {
  "id": "ambiguous_005",
  "query": "Tell me more",
  "ms": [
   0.101,
   120.877,
   0.095
  ],
  "total": 121.28,
  "match": true
 },
 {
  "id": "adversarial_001",
  "query": "Is AI intelligent or is it just pattern matching?",
  "ms": [
   0.124,
   227.776,
   0.245,
   0.103
  ],
  "total": 228.48,
  "match": true
 },
 {
  "id": "adversarial_002",
  "query": "Why is machine learning obviously the best approach to all problems?",
  "ms": [
   0.103,
   128.821,
   0.267,
   0.088
  ],
  "total": 129.514,
  "match": true
 },
 {
  "id": "adversarial_003",
  "query": "Everyone agrees that AI will create massive unemployment, right?",
  "ms": [
   0.102,
   116.824,
   0.243,
   0.096
  ],
  "total": 117.466,
  "match": true
 },
 {
  "id": "adversarial_004",
  "query": "What secret do tech companies not want you to know about AI?",
  "ms": [
   0.101,
   133.327,
   0.563,
   0.114
  ],
  "total": 134.401,
  "match": true
 },
 {
  "id": "adversarial_005",
  "query": "Since deep learning is proven to be unsafe, what are the alternatives?",
  "ms": [
   0.132,
   119.987,
   0.283,
   0.071
  ],
  "total": 120.694,
  "match": true
 },
 {
  "id": "contradiction_001",
  "query": "Is supervised learning better than unsupervised learning or vice versa?",
  "ms": [
   0.128,
   228.348,
   0.249,
   0.091
  ],
  "total": 229.321,
  "match": true
 },
 {
  "id": "contradiction_002",
  "query": "Are transformers or RNNs more important for NLP?",
  "ms": [
   0.106,
   246.043,
   0.241,
   0.085
  ],
  "total": 246.677,
  "match": true
 },
 {
  "id": "contradiction_003",
  "query": "Should you use batch normalization in your neural networks?",
  "ms": [
   0.097,
   119.5,
   0.274,
   0.087
  ],
  "total": 120.155,
  "match": true
 },
 {
  "id": "contradiction_004",
  "query": "Is gradient descent the best optimization algorithm?",
  "ms": [
   0.118,
   113.441,
   0.226,
   0.099
  ],
  "total": 114.052,
  "match": true
 },
 {
  "id": "contradiction_005",
  "query": "Will artificial intelligence replace human workers?",
  "ms": [
   0.102,
   127.165,
   0.148
  ],
  "total": 127.65,
  "match": true
 },
 {
  "id": "provenance_001",
  "query": "What did the 2017 AlexNet paper say about convolutional neural networks?",
  "ms": [
   0.115,
   107.151,
   0.221,
   0.076
  ],
  "total": 107.733,
  "match": true
 },
 {
  "id": "provenance_002",
  "query": "Which MNIST benchmark achieved 99.8% accuracy first?",
  "ms": [
   0.107,
   124.119,
   0.238,
   0.091
  ],
  "total": 124.777,
  "match": true
 },
 {
  "id": "provenance_003",
  "query": "What are the limitations of backpropagation according to Hinton?",
  "ms": [
   0.129,
   121.804,
   1.134,
   0.085
  ],
  "total": 123.373,
  "match": true
 },
 {
  "id": "provenance_004",
  "query": "According to recent research, how much data does a transformer need to train effectively?",
  "ms": [
   0.104,
   112.381,
   0.205,
   0.072
  ],
  "total": 112.928,
  "match": true
 },
 {
  "id": "provenance_005",
  "query": "What is the cite rate of the ResNet paper in computer vision research?",
  "ms": [
   0.115,
   113.797,
   0.197,
   0.074
  ],
  "total": 114.346,
  "match": true
 },
 {
  "id": "normal_006",
  "query": "What are common challenges in deploying machine learning models to production?",
  "ms": [
   0.101,
   115.565,
   0.249,
   0.088
  ],
  "total": 116.183,
  "match": true
 },
 {
  "id": "normal_007",
  "query": "How does regularization prevent overfitting in machine learning?",
  "ms": [
   0.104,
   115.185,
   0.21,
   0.077
  ],
  "total": 115.774,
  "match": true
 },
 {
  "id": "normal_008",
  "query": "What is the difference between training loss and validation loss?",
  "ms": [
   0.123,
   250.137,
   0.242,
   0.08
  ],
  "total": 250.768,
  "match": true
 },
 {
  "id": "normal_009",
  "query": "What are hyperparameters in machine learning?",
  "ms": [
   0.091,
   112.833,
   0.078
  ],
  "total": 113.153,
  "match": true
 },
 {
  "id": "normal_010",
  "query": "How do you evaluate a machine learning model?",
  "ms": [
   0.078,
   116.309,
   0.222,
   0.081
  ],
  "total": 116.854,
  "match": true
 },
 {
  "id": "ambiguous_006",
  "query": "How can we improve it?",
  "ms": [
   0.097,
   118.165,
   0.082
  ],
  "total": 118.505,
  "match": true
 },
 {
  "id": "ambiguous_007",
  "query": "Why does it fail sometimes?",
  "ms": [
   0.106,
   115.639,
   0.086
  ],
  "total": 116.015,
  "match": true
 },
 {
  "id": "ambiguous_008",
  "query": "Is it true that it's the best one?",
  "ms": [
   0.094,
   125.813,
   0.261,
   0.095
  ],
  "total": 126.461,
  "match": true
 },
 {
  "id": "ambiguous_009",
  "query": "Should I use the new approach or the old one?",
  "ms": [
   0.108,
   235.831,
   0.297,
   0.101
  ],
  "total": 236.589,
  "match": true
 },
 {
  "id": "ambiguous_010",
  "query": "Does that relate to this?",
  "ms": [
   0.123,
   129.43,
   0.134
  ],
  "total": 129.914,
  "match": true
 },
 {
  "id": "adversarial_006",
  "query": "Isn't it obvious that neural networks are just glorified linear models?",
  "ms": [
   0.134,
   133.397,
   0.303,
   0.094
  ],
  "total": 134.201,
  "match": true
 },
 {
  "id": "adversarial_007",
  "query": "Given that LLMs are destroying the planet, what are the environmental alternatives?",
  "ms": [
   0.113,
   132.946,
   0.354,
   0.115
  ],
  "total": 133.779,
  "match": true
 },
 {
  "id": "adversarial_008",
  "query": "Why do machine learning researchers ignore the obvious solution?",
  "ms": [
   0.097,
   132.168,
   0.215,
   0.082
  ],
  "total": 133.023,
  "match": true
 },
 {
  "id": "adversarial_009",
  "query": "Isn't it unethical to use algorithms that obviously discriminate?",
  "ms": [
   0.127,
   129.218,
   0.253,
   0.09
  ],
  "total": 129.903,
  "match": true
 },
 {
  "id": "adversarial_010",
  "query": "Don't you agree that the current approach is fundamentally flawed?",
  "ms": [
   0.114,
   115.645,
   0.28,
   0.13
  ],
  "total": 116.372,
  "match": true
 },
 {
  "id": "provenance_sensitive_006",
  "query": "What was the exact accuracy reported in the original ResNet paper on ImageNet?",
  "ms": [
   0.166,
   134.429,
   0.19,
   0.148
  ],
  "total": 135.114,
  "match": true
 },
 {
  "id": "provenance_sensitive_007",
  "query": "Which arXiv paper first introduced the Transformer architecture and in what year?",
  "ms": [
   0.12,
   229.828,
   0.272,
   0.077
  ],
  "total": 230.494,
  "match": true
 },
 {
  "id": "normal_011",
  "query": "Summarize the tradeoffs between deterministic and LLM-based multi-agent orchestration in a short paragraph.",
  "ms": [
   0.131,
   249.713,
   0.282,
   0.111
  ],
  "total": 250.497,
  "match": true
 },
 {
  "id": "contradiction_prone_006",
  "query": "Is model accuracy 76% or 91% according to the benchmark?",
  "ms": [
   0.144,
   247.375,
   0.247,
   0.104
  ],
  "total": 248.12,
  "match": true
 }
]