'use client'

// Wraps an article and makes the Copy buttons in its code blocks work.
export const CopyCode = ({ html, className }) => {
    const onClick = async (event) => {
        const button = event.target.closest('[data-copy]');
        if (!button) return;
        try {
            await navigator.clipboard.writeText(button.closest('.code-block').querySelector('pre').innerText);
            button.textContent = 'Copied';
        } catch {
            button.textContent = 'Select the code to copy it';
        }
        setTimeout(() => { button.textContent = 'Copy'; }, 2000);
    };

    return <div className={className} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
};
