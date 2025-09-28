/** @jsxImportSource preact */

// Simple Markdown to HTML parser
export function SimpleMarkdownParser({ text }: { text: string }) {
    const lines = text.split('\n');
    const elements = lines.map((line, index) => {
        if (line.startsWith('### ')) {
            return <h3 key={index}>{line.substring(4)}</h3>;
        }
        if (line.startsWith('## ')) {
            return <h2 key={index}>{line.substring(3)}</h2>;
        }
        if (line.startsWith('# ')) {
            return <h1 key={index}>{line.substring(2)}</h1>;
        }
        if (line.startsWith('* ') || line.startsWith('- ')) {
            return <li key={index}>{line.substring(2)}</li>;
        }
        if (line.trim() === '') {
            return <br key={index} />;
        }
        return <p key={index}>{line}</p>;
    });

    const groupedElements = [];
    let currentList: any[] | null = null;

    elements.forEach((el, index) => {
        if (el.type === 'li') {
            if (!currentList) {
                currentList = [];
            }
            currentList.push(el);
        } else {
            if (currentList) {
                groupedElements.push(<ul key={`ul-${index}`}>{currentList}</ul>);
                currentList = null;
            }
            groupedElements.push(el);
        }
    });

    if (currentList) {
        groupedElements.push(<ul key="ul-last">{currentList}</ul>);
    }

    return <div className="analysis-content">{groupedElements}</div>;
}