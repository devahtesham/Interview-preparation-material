# AI Revision Notes & Agentic AI Glossary

## 1. Key differences between AI eras

The easiest way to remember the evolution is to focus on **where the system gets its knowledge and how it uses that knowledge**.

| Approach | Where does its knowledge come from? | What does it do? |
|---|---|---|
| Rule-based / Symbolic AI | Human-written rules and facts | Applies logic and predefined rules. |
| Search-based AI | Defined states, actions, and search strategies | Explores possible solutions. |
| Expert Systems | Human experts' domain knowledge | Makes specialized, rule-based decisions. |
| Machine Learning | Training data | Learns patterns to make predictions or decisions. |
| Deep Learning | Data processed through multilayer neural networks | Learns complex representations and patterns. |
| LLMs | Large-scale training data and learned model parameters | Processes and generates language. |
| Generative AI | Learned generative models | Creates new content. |
| RAG | External documents or knowledge sources, combined with an AI model | Generates answers grounded in retrieved information. |
| AI Agents | A model, available tools, task context, and observations | Selects actions and responds to their results. |
| Agentic AI | Models, tools, state, feedback, and planning mechanisms | Coordinates multiple steps toward a broader goal. |

### Remember these five distinctions

- **AI vs. ML:** AI is the broad field; ML is a subset of AI that learns patterns from data.
- **ML vs. Deep Learning:** Deep learning is a subset of ML based on multilayer neural networks.
- **LLM vs. Generative AI:** LLMs specialize in language; generative AI also includes image, audio, and video generation.
- **LLM vs. AI Agent:** An LLM generates model outputs; an agent uses a model within a system that can select actions and use tools.
- **AI Agent vs. Agentic AI:** The terms overlap. Agentic AI generally emphasizes more elaborate goal-directed planning, feedback, and coordination.

---

## 2. Machine Learning — revision notes

**Definition:** Machine Learning is a branch of AI in which algorithms learn patterns from data to make predictions, decisions, or other useful outputs without requiring humans to explicitly program every rule.

### The three main types of Machine Learning

#### 1. Supervised Learning

**Key idea: Labeled data**

The model learns from examples that contain both inputs and their correct answers.

- **Goal:** Predict an output for new data.
- **Example:** Emails labeled `Spam` or `Not Spam`.
- **Common tasks:** Classification and regression.
- **Algorithms:** Linear regression, logistic regression, decision trees, support vector machines.

#### 2. Unsupervised Learning

**Key idea: Unlabeled data**

The model searches for patterns or structure without predefined target answers.

- **Goal:** Discover groups, relationships, or useful representations.
- **Example:** Grouping customers by purchasing behavior.
- **Common tasks:** Clustering and dimensionality reduction.
- **Algorithms:** K-means, DBSCAN, PCA.

#### 3. Reinforcement Learning (RL)

**Key idea: agent learn via trial and error and in result it gets Rewards and penalties which update its policy**

Reinforcement Learning (RL) is a machine learning method where an AI program—called an agent—learns to make decisions by trying out different actions in an environment and seeing what happens. Instead of being trained on a fixed set of labeled examples (like supervised learning), the agent learns through trial and error. It receives positive feedback (rewards) for good actions and negative feedback (penalties) for bad ones


Core Components of Reinforcement Learning

• Agent: The learner or decision-maker (e.g., a robot, a self-driving car, or a game AI).
• Environment: The world or system the agent moves around in and interacts with.
• State: The current situation or position of the agent.
• Action: Every move or choice the agent can make.
• Reward: The score, treat, or penalty the environment gives back after an action.
• Policy: The internal rulebook or strategy the agent uses to decide what action to take next

Its is quite relevance to Agentic AI .

### Quick comparison

| Feature | Supervised | Unsupervised | Reinforcement |
|---|---|---|---|
| Training signal | Correct labels or target values | No predefined target labels | Rewards or penalties |
| Learns from | Input–answer examples | Structure in data | Actions and resulting feedback |
| Example | Predict house prices | Segment customers | Learn to navigate a maze |
| Main objective | Predict outputs | Discover patterns | Maximize cumulative reward |

### Important machine-learning concepts to remember

- **Dataset:** The collection of examples used for training, validation, or testing.
- **Features:** Input variables used by a model.
- **Label / Target:** The expected output in supervised learning.
- **Training:** The process of adjusting model parameters using data.
- **Inference:** Using a trained model to produce an output.
- **Loss function:** Measures how poorly a model's predictions match the training targets.
- **Overfitting:** When a model learns training data too specifically and performs poorly on unseen data.
- **Generalization:** The ability to perform well on new, unseen examples.
- **Model evaluation:** Measuring performance on suitable held-out data.

**Important clarification:** These are the three classic learning paradigms, but they are not an exhaustive list of every training method. Self-supervised learning, for example, is especially important in modern LLMs: models create learning targets from the data itself, such as predicting the next token.

Also, reinforcement learning is conceptually relevant to agentic AI, but **an AI agent does not necessarily use reinforcement learning**. Many LLM-based agents use a pretrained model, tool calling, and an execution loop without training a new RL policy.

---

## 3. Agentic AI Glossary for an AI Engineer

This glossary covers core terms to learn while progressing from GenAI application development toward building production-grade Agentic AI systems.

### A. Core AI and LLM concepts

**1. LLM (Large Language Model)**

A model trained on large amounts of data to process and generate language. Examples include GPT-family models and other language models.

**2. Prompt Engineering**

Designing instructions and context to guide a model's output. Example: asking for valid JSON rather than a free-form paragraph.

**3. Tokenization and Tokens**

The process of splitting text into units that a model can process. Token count affects context usage, latency, and often cost.

**4. Context Window**

The amount of input and conversation context a model can process in one request. A context window is not the same as persistent memory.

**5. Embeddings**

Numerical vector representations of text or other data. They are commonly used for semantic search and similarity comparisons.

**6. Temperature**

A generation parameter that affects the distribution used to select output tokens. Lower values tend to produce more predictable outputs, but do not guarantee correctness.

**7. Structured Outputs**

Constraining a model's response to a specified format, such as a JSON schema. Useful when connecting AI outputs to application code.

### B. Agent architecture and decision-making

**8. AI Agent**

A system that observes information, selects actions, and uses their results to pursue a goal.

**9. Agentic Workflow**

A process in which an AI system coordinates multiple steps, decisions, and feedback cycles to complete a task.

**10. Goal Decomposition**

Breaking a large task into smaller, manageable subtasks. Example: splitting application development into API, frontend, testing, and deployment tasks.

**11. Planning**

Determining which actions to perform, in what order, and how to reach a goal.

**12. Reasoning**

The model's process of using available information to derive conclusions or select a response or action. Reasoning outputs can still be incorrect.

**13. Agent Loop**

The repeated cycle of selecting an action, executing it, observing the result, and deciding what to do next.

**14. State Management**

Tracking the current task status, observations, completed actions, and pending work so the agent can continue coherently.

**15. Memory**

Information retained for later use. Common distinctions include working or short-term context, conversation history, and persistent memory across sessions.

**16. Reflection / Self-Correction**

Evaluating an output or action, identifying a possible problem, and attempting a correction. This improves some workflows but does not guarantee accuracy.

### C. Tools, knowledge, and external systems

**17. Tool Calling / Function Calling**

Allowing a model to request a defined function with structured arguments. The application executes the function and returns its result.

**18. API Integration**

Connecting an AI application to external services, such as databases, payment systems, weather APIs, or CRMs.

**19. RAG (Retrieval-Augmented Generation)**

Retrieving relevant external information and supplying it to a model to help generate a grounded answer.

**20. Vector Database**

A database designed to store and search vector embeddings. Commonly used for semantic retrieval in RAG applications.

**21. Semantic Search**

Searching for information based on meaning and context rather than relying exclusively on exact keyword matches.

**22. MCP (Model Context Protocol)**

An open protocol for connecting AI applications to external tools and context sources through standardized interfaces. It can simplify integrations with supported services.

**23. Short-Term vs. Long-Term Memory**

Short-term memory supports the current task or conversation; long-term memory retains selected information for future tasks. Implementations vary by framework and application.

### D. Multi-agent systems and coordination

**24. Multi-Agent System**

A system containing multiple agents that cooperate, coordinate, or independently perform parts of a larger task.

**25. Orchestrator**

The component that coordinates tasks, delegates work, manages execution order, and combines results.

**26. Specialized Agent**

An agent configured for a particular responsibility, such as research, coding, testing, or data analysis.

**27. Handoff**

Transferring a task or control from one agent to another, such as from a research agent to a writing agent.

**28. Parallel Execution**

Running independent tasks at the same time to reduce total execution time, provided their dependencies allow it.

**29. Human-in-the-Loop (HITL)**

Requiring human input, review, or approval at selected points, especially for consequential actions.

### E. Production, evaluation, and security

**30. Hallucination**

When a model generates information that is false, unsupported, or fabricated but may sound convincing.

**31. Guardrails**

Controls that constrain inputs, outputs, or actions to improve safety, compliance, and reliability.

**32. Evaluation (Evals)**

Systematic tests that measure an AI system's quality, correctness, tool selection, and task-completion performance.

**33. Observability and Tracing**

Recording execution steps, model calls, tool calls, errors, latency, and other signals to understand what happened during a run.

**34. Reliability and Error Recovery**

Handling timeouts, API failures, invalid outputs, and unsuccessful actions using appropriate retries, fallbacks, and recovery procedures.

**35. Idempotency**

Designing an operation so that repeating it produces the same intended effect as performing it once. Critical when agents retry API requests that create payments, orders, or other records.

**36. Prompt Injection**

Malicious or misleading instructions embedded in user input or external content that attempt to override intended behavior or manipulate an agent.

**37. Least Privilege**

Giving an agent only the permissions it needs. For example, a research agent should not receive permission to delete production database records.

**38. Human Approval Gates**

Explicit checkpoints requiring approval before actions such as sending sensitive emails, issuing refunds, or deploying code.

### F. Advanced concepts to learn later

| Term | Meaning |
|---|---|
| **Agentic RAG** | A retrieval workflow where an agent decides what to search for, evaluates results, and may perform additional retrieval steps. |
| **Planning and Execution** | Separating task planning from the actual execution of actions. |
| **Workflow vs. Autonomous Agent** | A workflow follows a defined process; an autonomous agent has more freedom to select actions. Both can be combined. |
| **Fine-Tuning** | Further training a model to adapt its behavior to particular tasks or data. |
| **RLHF** | Reinforcement learning from human feedback; one approach for aligning model behavior with human preferences. |
| **Model Routing** | Selecting different models based on task complexity, cost, latency, or capability. |
| **Agent Benchmark** | A standardized evaluation of agent capabilities on a set of tasks. |
| **Sandboxing** | Running code or tools in an isolated environment to limit potential damage. |
| **Long-Horizon Tasks** | Tasks requiring many dependent steps, where errors and accumulated context become increasingly important. |
| **Agentic Security** | Protecting agents, tools, data, and execution environments against misuse and unintended actions. |

---

## Suggested learning order

Given a software-development background, a practical learning sequence is:

1. Python basics for AI.
2. LLM API integration and structured outputs.
3. Embeddings and RAG.
4. Tool calling and API integration.
5. Agent loops, state management, and memory.
6. Planning and task decomposition.
7. Evaluation, tracing, security, and error recovery.
8. Multi-agent orchestration and advanced agentic workflows.

**Suggested first project:** Build a developer assistant that searches project documentation, inspects API responses, generates SQL queries, and runs approved queries against a test database. This combines familiar software-development skills with the core building blocks of Agentic AI.
