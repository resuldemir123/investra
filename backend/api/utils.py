
import matplotlib.pyplot as plt
import seaborn as sns
import io
import base64
import numpy as np

def generate_chart(scores, industry_average=None):
    """
    Generates a radar chart or bar chart for the analysis scores.
    Returns a base64 encoded string of the PNG image.
    """
    try:
        # Set style
        sns.set_theme(style="whitegrid")
        
        # Prepare data
        labels = list(scores.keys())
        values = list(scores.values())
        
        # Number of variables
        num_vars = len(labels)
        
        # Compute angle for each axis
        angles = np.linspace(0, 2 * np.pi, num_vars, endpoint=False).tolist()
        
        # The plot is a circle, so we need to "close the loop"
        values += values[:1]
        angles += angles[:1]
        
        # Initialize figure
        fig, ax = plt.subplots(figsize=(6, 6), subplot_kw=dict(polar=True))
        
        # Draw one axe per variable + add labels
        plt.xticks(angles[:-1], [l.upper() for l in labels], color='#64748b', size=10)
        
        # Draw ylabels
        ax.set_rlabel_position(0)
        plt.yticks([25, 50, 75, 100], ["25", "50", "75", "100"], color="#94a3b8", size=8)
        plt.ylim(0, 100)
        
        # Plot data
        ax.plot(angles, values, linewidth=2, linestyle='solid', color='#06b6d4')
        ax.fill(angles, values, '#06b6d4', alpha=0.2)
        
        # Add industry average if provided (Optional)
        if industry_average:
            avg_values = list(industry_average.values())
            avg_values += avg_values[:1]
            ax.plot(angles, avg_values, linewidth=1, linestyle='dashed', color='#94a3b8', label='Sektör Ort.')
            ax.fill(angles, avg_values, '#94a3b8', alpha=0.1)
            plt.legend(loc='upper right', bbox_to_anchor=(0.1, 0.1), fontsize='small')

        # Clean up
        ax.spines['polar'].set_visible(False)
        ax.grid(color='#e2e8f0')
        ax.set_facecolor('#f8fafc') # Light bg for print friendly

        # Save to buffer
        buf = io.BytesIO()
        plt.tight_layout()
        plt.savefig(buf, format='png', transparent=True, dpi=300)
        buf.seek(0)
        image_base64 = base64.b64encode(buf.read()).decode('utf-8')
        plt.close(fig)
        
        return image_base64
    except Exception as e:
        print(f"Chart generation error: {e}")
        return None
