export const reviewerData = {
  title: 'Research in Computer Science Reviewer',
  chapters: [
    {
      id: 'ch1',
      title: 'Foundations of Research',
      topics: [
        {
          id: '1.1',
          title: 'Introduction To Research',
          content: `<h3>Meaning and Purpose of Research</h3>
<p>Research is a systematic process of collecting, analyzing, and interpreting information to answer questions or solve problems. Its purposes include discovering new knowledge, solving problems, improving existing knowledge, supporting decision-making, and developing critical thinking skills.</p>

<h3>Research in Daily Life and Professions</h3>
<p>In daily life, we use research when comparing prices online, checking product expiration dates, fact-checking news, or learning new skills through tutorials. In professions, research helps businesses understand customers, healthcare workers find better treatments, technologists test apps, and educators improve teaching methods.</p>

<h3>Types of Knowledge</h3>
<ul>
<li><strong>A Priori Knowledge:</strong> Knowledge independent of experience; known through reasoning alone (e.g., mathematical truths like 2+2=4)</li>
<li><strong>A Posteriori Knowledge:</strong> Knowledge dependent on experience or observation (e.g., "The sun rises in the east")</li>
<li><strong>Explicit Knowledge:</strong> Knowledge that can be easily documented and shared (e.g., manuals, formulas)</li>
<li><strong>Tacit Knowledge:</strong> Knowledge gained through personal experience that's difficult to transfer (e.g., riding a bike)</li>
<li><strong>Procedural Knowledge:</strong> Knowledge of how to do something (e.g., programming in Python)</li>
<li><strong>Declarative Knowledge:</strong> Knowledge of facts and information (e.g., Manila is the capital of the Philippines)</li>
</ul>

<h3>Research Vs. Report Writing</h3>
<p>Research is the systematic process of investigating to discover new knowledge or solve problems through data collection and analysis. Report writing is the communication of those findings in a structured format. Research comes first; report writing is the final step.</p>

<h3>Importance of Research in Computer Science</h3>
<p>In academics, research advances knowledge through new algorithms and theories, improves CS education, and develops problem-solving skills. In industry, research drives innovation, creates new products, solves real-world problems, improves software and hardware, and helps companies stay competitive in areas like AI, cybersecurity, and data science.</p>`
        },
        {
          id: '1.2',
          title: 'Nature and Characteristics of Research',
          content: `<h3>Systematic Process</h3>
<p>Research follows a structured, step-by-step approach: (1) Identify the problem, (2) Review literature, (3) Formulate hypothesis/objectives, (4) Design methodology, (5) Collect data, (6) Analyze data, (7) Draw conclusions, and (8) Report findings. This ensures logical progression and reliable results.</p>

<h3>Empirical and Logical Reasoning</h3>
<ul>
<li><strong>Logical Reasoning:</strong> Uses rules and deduction to reach conclusions; moves from general to specific (e.g., All humans are mortal → Socrates is human → Socrates is mortal)</li>
<li><strong>Empirical Reasoning:</strong> Based on observation and experience; moves from specific observations to general conclusions (e.g., observing that ice melts when heated)</li>
</ul>
<p>Both work together in research—logic forms theories, empirical evidence tests them.</p>

<h3>Objective Vs. Subjective Thinking</h3>
<ul>
<li><strong>Objective Thinking:</strong> Based on facts, data, and evidence; not influenced by feelings; measurable and verifiable (e.g., "80% of students passed," "Today is January 20, 2026")</li>
<li><strong>Subjective Thinking:</strong> Based on personal opinions, beliefs, and experiences; influenced by emotions (e.g., "Face-to-face learning is more effective," "Studying at night is better")</li>
</ul>

<h3>Ethics in Research</h3>
<p>Ethics are moral principles guiding responsible research. Key principles include: informed consent (participants know what they're agreeing to), voluntary participation (no coercion), confidentiality (protecting private information), beneficence (maximizing benefits), non-maleficence (minimizing harm), and honesty (no fabrication or falsification). Unethical practices like plagiarism, data fabrication, and falsification can lead to academic penalties and loss of credibility.</p>

<h3>Limitations of Research</h3>
<p>Limitations are constraints that may affect results. Common limitations include: small sample size (few respondents), sampling bias (unrepresentative sample), time constraints (short study period), data collection issues (self-reported bias), limited scope (focusing only on certain variables), and researcher bias (personal assumptions). Acknowledging limitations shows honesty and helps readers interpret findings correctly.</p>`
        },
        {
          id: '1.3',
          title: 'Types of Research',
          content: `<h3>Quantitative Research</h3>
<p>Research that uses numbers and measurements to answer "how many" or "how much." It uses surveys, experiments, and statistical analysis with large sample sizes. Example: "80% of USM students feel stressed." It is objective, replicable, and results can be generalized, but may miss deeper meaning.</p>

<h3>Qualitative Research</h3>
<p>Research that seeks to understand the nature, quality, and meaning of phenomena, especially human behavior and experiences. It answers "why" and "how" through interviews, observations, and open-ended questions. Example: Asking why students like or dislike a dish, not just how many like it. It explores motivations and feelings that cannot be measured in numbers.</p>

<h3>Mixed Methods Research</h3>
<p>Combines both quantitative and qualitative approaches in one study. It uses both numbers and words, answering both "how many" and "why." For example, surveying 200 students about stress (quantitative) then interviewing 10 about reasons for stress (qualitative). Provides comprehensive understanding through triangulation.</p>

<h3>Basic Vs. Applied Research</h3>
<ul>
<li><strong>Basic Research:</strong> Aims to expand knowledge for its own sake; no immediate practical application. Example: Studying how memory works or understanding gravity. Outcome is theories and principles.</li>
<li><strong>Applied Research:</strong> Aims to solve specific, practical problems. Example: Developing a new study technique or creating better software. Outcome is solutions and products.</li>
</ul>

<h3>Descriptive, Correlational, Experimental</h3>
<ul>
<li><strong>Descriptive Research:</strong> Describes characteristics without influencing them; answers "What is happening?" Uses surveys and observations.</li>
<li><strong>Correlational Research:</strong> Examines relationships between variables without implying causation; answers "What is related?" Uses statistical analysis.</li>
<li><strong>Experimental Research:</strong> Investigates cause-and-effect relationships; answers "What causes this?" Uses manipulation of variables with treatment and control groups. Only experimental research implies causation.</li>
</ul>`
        }
      ]
    },
    {
      id: 'ch2',
      title: 'Problem Identification and Planning',
      topics: [
        {
          id: '2.1',
          title: 'Identifying Research Problems',
          content: `<h3>What is a Research Problem?</h3>
<p>A research problem is a clear, concise statement that identifies a gap in knowledge, an unresolved issue, or a question that needs investigation. It defines what the researcher wants to study and why it's important.</p>

<h3>Characteristics of a Good Research Problem</h3>
<ul>
<li><strong>Specific:</strong> Clearly defines what will be studied without being too broad or vague</li>
<li><strong>Researchable:</strong> Can be investigated using available methods, data, and resources</li>
<li><strong>Significant:</strong> Has importance to the field, contributes new knowledge, or solves a real problem</li>
<li><strong>Original:</strong> Addresses a gap in existing literature or offers a new perspective</li>
<li><strong>Feasible:</strong> Can be completed within time, budget, and resource constraints</li>
</ul>

<h3>Sources of Research Problems</h3>
<p>Research problems can come from various sources:</p>
<ul>
<li><strong>Personal Experience:</strong> Observations from daily life, work, or hobbies</li>
<li><strong>Literature Review:</strong> Gaps identified while reading existing research</li>
<li><strong>Current Events:</strong> Social issues, technological changes, or emerging trends</li>
<li><strong>Practical Problems:</strong> Issues faced by organizations, communities, or industries</li>
<li><strong>Theoretical Questions:</strong> Unanswered questions from existing theories</li>
<li><strong>Replication Studies:</strong> Verifying or extending previous research findings</li>
</ul>

<h3>Problem vs. Topic</h3>
<p>A research topic is broad (e.g., "Artificial Intelligence"), while a research problem is specific and focused (e.g., "How can machine learning algorithms improve early detection of cybersecurity threats in cloud computing environments?").</p>`
        },
        {
          id: '2.2',
          title: 'Research Planning and Design',
          content: `<h3>Research Planning Process</h3>
<p>Effective research planning involves systematic preparation to ensure the study is feasible, ethical, and likely to produce valid results. Planning begins after identifying the research problem and continues through methodology selection.</p>

<h3>Key Planning Considerations</h3>
<ul>
<li><strong>Scope and Feasibility:</strong> Define what can realistically be accomplished given time, budget, and resources</li>
<li><strong>Research Design:</strong> Choose appropriate methodology (quantitative, qualitative, or mixed methods)</li>
<li><strong>Data Collection:</strong> Plan how data will be gathered, from whom, and in what format</li>
<li><strong>Timeline:</strong> Create realistic schedule with milestones and deadlines</li>
<li><strong>Budget:</strong> Estimate costs for equipment, software, travel, participants, etc.</li>
<li><strong>Ethical Considerations:</strong> Plan for informed consent, confidentiality, and participant protection</li>
</ul>

<h3>Research Design Types</h3>
<ul>
<li><strong>Exploratory:</strong> Initial investigation to understand a phenomenon</li>
<li><strong>Descriptive:</strong> Detailed description of characteristics or behaviors</li>
<li><strong>Explanatory:</strong> Examination of relationships and causes</li>
<li><strong>Evaluative:</strong> Assessment of programs, interventions, or policies</li>
</ul>

<h3>Creating a Research Timeline</h3>
<p>A typical research timeline includes:</p>
<ul>
<li>Month 1-2: Literature review and problem refinement</li>
<li>Month 3-4: Methodology development and pilot testing</li>
<li>Month 5-7: Data collection</li>
<li>Month 8-9: Data analysis</li>
<li>Month 10-11: Report writing and revisions</li>
<li>Month 12: Final submission and presentation</li>
</ul>

<h3>Risk Assessment</h3>
<p>Identify potential risks and create contingency plans:</p>
<ul>
<li>Low response rates in surveys</li>
<li>Technical difficulties with data collection tools</li>
<li>Changes in research context during the study</li>
<li>Unexpected ethical issues</li>
</ul>`
        },
        {
          id: '2.3',
          title: 'Defining Research Objectives',
          content: `<h3>Research Goals and Objectives</h3>
<p>Research objectives are specific statements that describe what the research aims to achieve. They provide direction and help determine the methods and measurements used in the study.</p>

<h3>Qualities of Good Objectives</h3>
<ul>
<li><strong>Specific:</strong> Clearly states the target and scope of the study</li>
<li><strong>Measurable:</strong> Allows for evaluation of whether the goal was achieved</li>
<li><strong>Achievable:</strong> Realistic given the available resources and time</li>
<li><strong>Relevant:</strong> Directly related to the research problem and field of study</li>
<li><strong>Time-bound:</strong> Includes a timeline or deadline when appropriate</li>
</ul>

<h3>Types of Objectives</h3>
<ul>
<li><strong>General Objective:</strong> A broad statement of the overall goal of the research</li>
<li><strong>Specific Objectives:</strong> Detailed, measurable targets that support the general objective</li>
</ul>

<h3>Example of Research Objectives</h3>
<p>General Objective: To investigate how adaptive learning software affects student engagement in computer science courses.</p>
<p>Specific Objectives:</p>
<ul>
<li>Analyze the impact of adaptive features on completion rates.</li>
<li>Measure student satisfaction and motivation before and after using the software.</li>
<li>Evaluate which features are most effective for different learner types.</li>
</ul>

<h3>Planning Next Steps</h3>
<p>After defining objectives, researchers should identify the data needed, choose methods, and determine how findings will be analyzed and reported.</p>`
        }
      ]
    },
    {
      id: 'ch3',
      title: 'Chapter 3: Literature Review',
      topics: [
        {
          id: 'what-is-a-literature-review',
          title: 'What is a Literature Review?',
          content: '<p>A literature review summarizes and analyzes existing research relevant to a topic.</p><p>It helps position new research within the current knowledge base.</p>'
        },
        {
          id: 'purpose-of-a-literature-review',
          title: 'Purpose of a Literature Review',
          content: '<p>The literature review has multiple purposes:</p><ul><li>Show what is already known.</li><li>Identify gaps in knowledge.</li><li>Support the research question.</li><li>Explain why the study matters.</li></ul>'
        },
        {
          id: 'what-a-literature-review-is-not',
          title: 'What a Literature Review is NOT',
          content: '<p>A literature review is not just a list of summaries.</p><ul><li>It is not a bibliography.</li><li>It is not an unstructured collection of quotes.</li><li>It is not filler content.</li></ul>'
        },
        {
          id: 'three-types-of-literature-review-organization',
          title: 'Three Types of Literature Review Organization',
          content: '<p>Literature reviews are often organized in one of three ways:</p><table border="1" cellpadding="8" cellspacing="0"><tr><th>Type</th><th>Explanation</th><th>When to Use</th></tr><tr><td>Chronological</td><td>Arrange studies by date.</td><td>Use when development over time matters.</td></tr><tr><td>Thematic</td><td>Group research by themes or concepts.</td><td>Use when topics share common ideas.</td></tr><tr><td>Methodological</td><td>Organize by research methods.</td><td>Use when comparing approaches or tools.</td></tr></table>'
        },
        {
          id: 'summary-synthesis-and-evaluation',
          title: 'Summary, Synthesis, and Evaluation',
          content: '<p>Good literature reviews combine three tasks:</p><ul><li><strong>Summary</strong> - restate what each source says.</li><li><strong>Synthesis</strong> - connect sources and discover patterns.</li><li><strong>Evaluation</strong> - assess strengths and limitations.</li></ul>'
        },
        {
          id: 'parts-of-a-literature-review',
          title: 'Parts of a Literature Review',
          content: '<p>A literature review typically includes:</p><ul><li>An introduction that explains scope and purpose.</li><li>Thematic or chronological sections.</li><li>A conclusion that summarizes gaps and directions.</li></ul>'
        },
        {
          id: 'tips-on-citation',
          title: 'Tips on Citation',
          content: '<p>Citing sources correctly is essential.</p><ul><li>Use a consistent citation style.</li><li>Include full references for each source.</li><li>Quote sparingly and paraphrase clearly.</li><li>Give credit for ideas and data.</li></ul>'
        },
        {
          id: 'sample-literature-review-excerpt-annotated',
          title: 'Sample Literature Review Excerpt (Annotated)',
          content: '<p>Annotated excerpts clarify how sources contribute to an argument.</p><p>For example, one study may provide foundational theory while another validates a technique.</p>'
        },
        {
          id: 'key-terms-defined',
          title: 'Key Terms Defined',
          content: '<p>Key terms in a literature review should be defined clearly.</p><ul><li><strong>Research gap</strong> - an area lacking sufficient study.</li><li><strong>Theoretical framework</strong> - the set of concepts guiding the study.</li><li><strong>Peer-reviewed</strong> - evaluated by experts before publication.</li></ul>'
        }
      ]
    }
  ],
  quizzes: [
    {
      id: 'ch1-quiz',
      title: 'Chapter 1: Meaning and Nature of Research Quiz',
      description: 'Comprehensive quiz covering all topics in Chapter 1. Test your understanding of research definitions, objectives, methods, and processes.',
      questions: [
        {
          question: 'What is the primary characteristic of research as a systematic process?',
          options: ['Random exploration', 'Structured investigation', 'Personal opinion', 'Trial and error'],
          answerIndex: 1
        },
        {
          question: 'Which research objective focuses on discovering new ideas?',
          options: ['Descriptive', 'Exploratory', 'Predictive', 'Explanatory'],
          answerIndex: 1
        },
        {
          question: 'What is the main difference between basic and applied research?',
          options: ['Basic seeks understanding, applied solves problems', 'Basic is qualitative, applied is quantitative', 'Basic is theoretical, applied is practical', 'All of the above'],
          answerIndex: 0
        },
        {
          question: 'Which research method involves controlled tests?',
          options: ['Survey', 'Case study', 'Experimental', 'Comparative'],
          answerIndex: 2
        },
        {
          question: 'What does research methodology explain?',
          options: ['Data collection tools', 'Overall research strategy', 'Statistical analysis', 'Literature sources'],
          answerIndex: 1
        },
        {
          question: 'Which step in the scientific method involves reviewing existing knowledge?',
          options: ['Ask a question', 'Formulate hypothesis', 'Review literature', 'Draw conclusions'],
          answerIndex: 2
        },
        {
          question: 'Why is learning research methodology important?',
          options: ['Improves critical thinking', 'Supports reproducibility', 'Helps choose tools', 'All of the above'],
          answerIndex: 3
        },
        {
          question: 'What is the first phase of the research process?',
          options: ['Collect data', 'Define the problem', 'Analyze results', 'Report findings'],
          answerIndex: 1
        },
        {
          question: 'Which criterion ensures research measures what it intends?',
          options: ['Reliability', 'Validity', 'Ethics', 'Transparency'],
          answerIndex: 1
        },
        {
          question: 'In computer science, what type of research might involve testing new algorithms?',
          options: ['Basic research', 'Applied research', 'Qualitative research', 'Quantitative research'],
          answerIndex: 1
        }
      ]
    },
    {
      id: 'ch2-quiz',
      title: 'Chapter 2: Research Problem and Definition Quiz',
      description: 'Comprehensive quiz covering all topics in Chapter 2. Assess your knowledge of problem identification, definition, and research questions.',
      questions: [
        {
          question: 'What is a research problem?',
          options: ['A solved issue', 'A clear statement of investigation', 'A research method', 'A hypothesis'],
          answerIndex: 1
        },
        {
          question: 'Where do research problems typically originate?',
          options: ['Only from literature', 'Multiple sources including industry', 'Only from personal experience', 'Only from theory'],
          answerIndex: 1
        },
        {
          question: 'What is the purpose of operational definitions?',
          options: ['Reduce ambiguity', 'Increase complexity', 'Limit scope', 'Expand research'],
          answerIndex: 0
        },
        {
          question: 'What do delimitations in research define?',
          options: ['Study boundaries', 'Research methods', 'Data sources', 'Conclusions'],
          answerIndex: 0
        },
        {
          question: 'Good research questions should be:',
          options: ['Vague', 'Clear and specific', 'Unresearchable', 'Too broad'],
          answerIndex: 1
        },
        {
          question: 'What is a hypothesis?',
          options: ['A proven fact', 'A testable prediction', 'A research method', 'A conclusion'],
          answerIndex: 1
        },
        {
          question: 'What is the illustration of problem definition process?',
          options: ['A random approach', 'From observation to clear statement', 'Only literature review', 'Only hypothesis formation'],
          answerIndex: 1
        },
        {
          question: 'Common errors in defining problems include:',
          options: ['Being too specific', 'Being too vague', 'Using clear terms', 'Following literature'],
          answerIndex: 1
        },
        {
          question: 'What does scope define in research?',
          options: ['Only time frame', 'Boundaries including participants and systems', 'Only methods', 'Only conclusions'],
          answerIndex: 1
        },
        {
          question: 'Why is selecting a research problem important?',
          options: ['Makes research easier', 'Ensures feasibility and relevance', 'Limits creativity', 'Increases complexity'],
          answerIndex: 1
        }
      ]
    },
    {
      id: 'ch3-quiz',
      title: 'Chapter 3: Literature Review Quiz',
      description: 'Comprehensive quiz covering all topics in Chapter 3. Evaluate your understanding of literature review purposes, organization, and practices.',
      questions: [
        {
          question: 'What is the main purpose of a literature review?',
          options: ['Summarize sources', 'Position new research', 'List references', 'All of the above'],
          answerIndex: 1
        },
        {
          question: 'A literature review is NOT:',
          options: ['A summary', 'A bibliography', 'A synthesis', 'An evaluation'],
          answerIndex: 1
        },
        {
          question: 'Which organization type arranges by publication date?',
          options: ['Thematic', 'Chronological', 'Methodological', 'Descriptive'],
          answerIndex: 1
        },
        {
          question: 'What are the three tasks in good literature reviews?',
          options: ['Summary, synthesis, evaluation', 'Reading, writing, citing', 'Searching, organizing, publishing', 'Planning, executing, reporting'],
          answerIndex: 0
        },
        {
          question: 'What are the typical parts of a literature review?',
          options: ['Introduction, sections, conclusion', 'Abstract, methods, results', 'Title, authors, references', 'Problem, hypothesis, data'],
          answerIndex: 0
        },
        {
          question: 'Why is citation important?',
          options: ['Increases word count', 'Gives credit and ensures transparency', 'Makes text longer', 'Avoids plagiarism only'],
          answerIndex: 1
        },
        {
          question: 'What do annotated excerpts do?',
          options: ['List sources', 'Clarify contributions', 'Count words', 'Format text'],
          answerIndex: 1
        },
        {
          question: 'What is a research gap?',
          options: ['A missing study', 'A complete area', 'A cited source', 'A bibliography'],
          answerIndex: 0
        },
        {
          question: 'When to use thematic organization?',
          options: ['When sequence matters', 'When topics share ideas', 'When methods vary', 'When dates are important'],
          answerIndex: 1
        },
        {
          question: 'What is peer-reviewed?',
          options: ['Self-published', 'Evaluated by experts', 'Unreviewed', 'Personal opinion'],
          answerIndex: 1
        }
      ]
    }
  ]
};
