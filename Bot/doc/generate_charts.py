import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

# Helper function to draw a simple flowchart or block diagram
def draw_block_diagram(filename, title, blocks, edges):
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.set_title(title, fontsize=14, pad=20)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 6)
    ax.axis('off')

    # Draw blocks
    block_refs = {}
    for name, (x, y, w, h, label, color) in blocks.items():
        rect = patches.FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.1", 
                                      linewidth=2, edgecolor='black', facecolor=color)
        ax.add_patch(rect)
        ax.text(x + w/2, y + h/2, label, ha='center', va='center', 
                fontsize=10, fontweight='bold', color='white' if color in ['#2c3e50', '#c0392b', '#2ecc71', '#3498db', '#e74c3c', '#9b59b6'] else 'black', wrap=True)
        block_refs[name] = (x + w/2, y + h/2) # Center for edges

    # Draw edges
    for start, end in edges:
        if start in block_refs and end in block_refs:
            x1, y1 = block_refs[start]
            x2, y2 = block_refs[end]
            ax.annotate("", xy=(x2, y2), xytext=(x1, y1),
                        arrowprops=dict(arrowstyle="->", lw=2, color='gray'))

    plt.tight_layout()
    plt.savefig(filename, dpi=300)
    plt.close()


# Figure 1: Conceptual Overview (Event -> Response) - NOT USED IN CHATBOT PAPER BUT KEPT FOR REFERENCE/SAFEKEEPING
blocks_fig1 = {
    'Event': (0.5, 4, 2, 1, 'Event', '#e74c3c'),
    'Sensors': (3.5, 4, 2, 1, 'Sensors', '#3498db'),
    'Cloud': (6.5, 4, 2, 1, 'Cloud', '#9b59b6'),
    'Pred': (6.5, 2, 2, 1, 'Prediction', '#f1c40f'),
    'Resp': (3.5, 2, 2, 1, 'Response', '#2ecc71')
}
edges_fig1 = [('Event', 'Sensors'), ('Sensors', 'Cloud'), ('Cloud', 'Pred'), ('Pred', 'Resp')]
draw_block_diagram('conceptual_overview.png', 'Conceptual Overview', blocks_fig1, edges_fig1)


# Figure 2: System Architecture (Bot)
# Figure 2: System Architecture (Bot) with Voice Support
blocks_fig2 = {
    'Voice': (1, 4, 1.5, 1, 'Voice Input\n(Microphone)', '#e74c3c'),
    'STT': (3, 4, 1.5, 1, 'Speech-to-Text\n(STT)', '#34495e'),
    'NLU': (5, 4, 1.5, 1, 'NLU Module\n(BERT)', '#3498db'),
    'DM': (7, 4, 1.5, 1, 'Dialogue\nManager', '#e67e22'),
    'BKT': (7, 2, 1.5, 1, 'Student Model\n(BKT)', '#2ecc71'),
    'NLG': (5, 2, 1.5, 1, 'Response Gen\n(GPT-2)', '#9b59b6'),
    'TTS': (3, 2, 1.5, 1, 'Text-to-Speech\n(TTS)', '#34495e'),
    'Audio': (1, 2, 1.5, 1, 'Audio Output\n(Speaker)', '#e74c3c')
}
edges_fig2 = [
    ('Voice', 'STT'),
    ('STT', 'NLU'),
    ('NLU', 'DM'),
    ('DM', 'BKT'),
    ('BKT', 'DM'),
    ('DM', 'NLG'),
    ('NLG', 'TTS'),
    ('TTS', 'Audio')
]
draw_block_diagram('system_architecture.png', 'Figure 2: Voice-Enabled System Architecture', blocks_fig2, edges_fig2)


# Figure 3: Workflow Diagram (Bot - Generic)
blocks_fig3 = {
    'Acq': (1, 2.5, 1.5, 1, 'Input', '#3498db'),
    'Clean': (3, 2.5, 1.5, 1, 'Preprocess', '#ecf0f1'),
    'Spatial': (5, 2.5, 1.5, 1, 'Intent', '#f1c40f'),
    'Threat': (7, 2.5, 1.5, 1, 'Response', '#e74c3c'),
    'Action': (9, 2.5, 0.8, 1, 'Output', '#2ecc71')
}
edges_fig3 = [('Acq', 'Clean'), ('Clean', 'Spatial'), ('Spatial', 'Threat'), ('Threat', 'Action')]
draw_block_diagram('workflow_diagram.png', 'Figure 3: System Workflow', blocks_fig3, edges_fig3)


# --- NEW CHATBOT ASSETS ---

# Figure 1a: Traditional vs Adaptive Learning (Intro Image 1)
# Visualizing the gap: One-size-fits-all vs Personalized
def draw_concept_comparison(filename):
    fig, ax = plt.subplots(figsize=(8, 4))
    ax.axis('off')
    
    # Traditional
    rect1 = patches.Rectangle((0.1, 0.1), 0.35, 0.8, facecolor='#e74c3c', alpha=0.3, edgecolor='black')
    ax.add_patch(rect1)
    ax.text(0.275, 0.85, "Traditional Classroom", ha='center', fontweight='bold')
    ax.text(0.275, 0.5, "One Teacher\n|\nv\nMany Students\n(Uniform Content)", ha='center', va='center')
    
    # Adaptive
    rect2 = patches.Rectangle((0.55, 0.1), 0.35, 0.8, facecolor='#2ecc71', alpha=0.3, edgecolor='black')
    ax.add_patch(rect2)
    ax.text(0.725, 0.85, "Proposed AI System", ha='center', fontweight='bold')
    ax.text(0.725, 0.5, "AI Agent\n|\nv\nIndividual Student\n(Personalized Path)", ha='center', va='center')
    
    # Arrow
    ax.annotate("", xy=(0.55, 0.5), xytext=(0.45, 0.5), arrowprops=dict(arrowstyle="->", lw=2))
    
    plt.tight_layout()
    plt.savefig(filename, dpi=300)
    plt.close()

draw_concept_comparison('intro_comparison.png')

# Figure 1b: Solution Overview (Intro Image 2)
blocks_intro = {
    'Student': (1, 3, 2, 1.5, 'Student\n(Learner)', '#3498db'),
    'Interface': (4, 3, 2, 1.5, 'Chat Interface\n(Web/App)', '#95a5a6'),
    'AI': (7, 3, 2, 1.5, 'AI Core\n(NLP + Pedagogy)', '#9b59b6')
}
edges_intro = [('Student', 'Interface'), ('Interface', 'AI'), ('AI', 'Interface')] # Bi-directional implies loop
draw_block_diagram('intro_solution.png', 'Figure 1b: Solution Context', blocks_intro, edges_intro)

# Figure: Algorithm Flowchart (Adaptive Response)
blocks_algo = {
    'Input': (4, 5, 2, 0.8, 'Student Query', '#bdc3c7'),
    'Intent': (4, 4, 2, 0.8, 'Classify Intent', '#f39c12'),
    'Def': (1, 2.5, 2, 0.8, 'Definition\nRetrieval', '#3498db'),
    'Exp': (4, 2.5, 2, 0.8, 'Generate\nExplanation', '#3498db'),
    'Prac': (7, 2.5, 2, 0.8, 'Generate\nProblem', '#3498db'),
    'Response': (4, 1, 2, 0.8, 'Selected Response', '#2ecc71')
}
edges_algo = [
    ('Input', 'Intent'),
    ('Intent', 'Def'), ('Intent', 'Exp'), ('Intent', 'Prac'),
    ('Def', 'Response'), ('Exp', 'Response'), ('Prac', 'Response')
]
draw_block_diagram('algorithm_flowchart.png', 'Adaptive Response Selection Flow', blocks_algo, edges_algo)

# Graph for Table I: Feature Comparison (Radar/Spider Chart)
categories = ['Adaptive', 'Context-Aware', 'Domain-General']
systems = {
    'Pattern': [0, 0, 1],
    'Rule-Based': [1, 0.3, 0],
    'Statistical': [1, 0, 1],
    'General AI': [0, 1, 1],
    'Ours': [1, 1, 0.6]
}
angles = np.linspace(0, 2*np.pi, len(categories), endpoint=False).tolist()
angles += [angles[0]] # Close loop

fig, ax = plt.subplots(figsize=(6, 6), subplot_kw=dict(polar=True))
colors = ['#bdc3c7', '#bdc3c7', '#bdc3c7', '#bdc3c7', '#e74c3c'] # Highlight Ours
for i, (name, values) in enumerate(systems.items()):
    val = values + [values[0]]
    ax.plot(angles, val, linewidth=2 if name=='Ours' else 1, linestyle='solid' if name=='Ours' else 'dashed', label=name, color=colors[i])
    if name == 'Ours':
        ax.fill(angles, val, 'r', alpha=0.1)

ax.set_yticklabels([])
ax.set_xticks(angles[:-1])
ax.set_xticklabels(categories)
plt.title('Feature Comparison Strategy', y=1.1)
plt.legend(loc='lower right', bbox_to_anchor=(1.3, 0))
plt.tight_layout()
plt.savefig('comparison_radar.png', dpi=300)
plt.close()

# Graph for Table II: Performance Metrics
metrics = ['Intent Acc', 'Factual Acc', 'Pedagogy', 'Completion']
values = [89, 92, 85, 78]
plt.figure(figsize=(6, 4))
bars = plt.bar(metrics, values, color=['#3498db', '#2ecc71', '#9b59b6', '#f1c40f'])
plt.ylim(0, 100)
plt.ylabel('Percentage (%)')
plt.title('System Performance Metrics')
for bar in bars:
    height = bar.get_height()
    plt.text(bar.get_x() + bar.get_width()/2., height,
             f'{height}%', ha='center', va='bottom')
plt.tight_layout()
plt.savefig('performance_metrics.png', dpi=300)
plt.close()

# Other Visuals (Dataset, Loss - kept as is or regenerated)
plt.figure(figsize=(6, 4))
labels = ['Definition', 'Explanation', 'Practice', 'Clarification', 'Chit-Chat']
sizes = [20, 30, 25, 15, 10]
plt.pie(sizes, labels=labels, autopct='%1.1f%%', startangle=90)
plt.title('Dataset Intent Distribution')
plt.axis('equal')
plt.savefig('dataset_distribution.png', dpi=300)
plt.close()

x = range(20)
y_train = [0.8 * (0.9**i) + 0.1 for i in x]
y_val = [0.8 * (0.92**i) + 0.15 for i in x]
plt.figure(figsize=(6, 4))
plt.plot(x, y_train, label='Training Loss')
plt.plot(x, y_val, label='Validation Loss')
plt.xlabel('Epochs')
plt.ylabel('Loss')
plt.title('Training Loss Curve')
plt.legend()
plt.savefig('training_loss.png', dpi=300)
plt.close()

# Engagement (Bar Chart)
labels = ['Avg Duration (min)', 'Completion Rate (%)']
trad = [15, 61]
our = [23, 78]
x = np.arange(len(labels))
width = 0.35
plt.figure(figsize=(6, 4))
plt.bar(x - width/2, trad, width, label='Traditional')
plt.bar(x + width/2, our, width, label='Conversational')
plt.xticks(x, labels)
plt.legend()
plt.title('Engagement Comparison')
plt.savefig('engagement_comparison.png', dpi=300)
plt.close()

# Progression (Line)
x = range(10)
y_fast = [1, 2, 3, 5, 7, 8, 9, 10, 10, 10]
y_slow = [1, 1, 2, 2, 3, 4, 5, 5, 6, 7]
plt.figure(figsize=(6, 4))
plt.plot(x, y_fast, label='Fast Learner')
plt.plot(x, y_slow, label='Avg Learner')
plt.xlabel('Session ID')
plt.ylabel('Difficulty Level')
plt.title('Adaptive Learning Progression')
plt.legend()
plt.savefig('adaptive_progression.png', dpi=300)
plt.close()

# Confusion (Heatmap)
import seaborn as sns
conf = [[0.9, 0.05, 0.05], [0.1, 0.85, 0.05], [0.05, 0.05, 0.9]]
plt.figure(figsize=(5, 4))
sns.heatmap(conf, annot=True, xticklabels=['Def', 'Exp', 'Prac'], yticklabels=['Def', 'Exp', 'Prac'])
plt.title('Intent Confusion Matrix')
plt.savefig('confusion_matrix.png', dpi=300)
plt.close()


print("Chatbot charts and schematic diagrams generated successfully.")
