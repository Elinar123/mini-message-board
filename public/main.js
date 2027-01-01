document.addEventListener('DOMContentLoaded', () => {
    const hasErrors = document.body.dataset.hasErrors === 'true';

    if (hasErrors) {
        document.querySelector('#latest-message')
            ?.scrollIntoView({ behavior: 'instant' });
    }
});