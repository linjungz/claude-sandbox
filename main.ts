/**
 * Returns a hello world greeting message
 * @returns {string} The hello world message
 */
function helloWorld(): string {
    return "abc hello world2";
}

/**
 * Displays the hello world message on the web page
 */
function displayHelloWorld(): void {
    const messageElement = document.getElementById('message');
    if (messageElement) {
        messageElement.textContent = helloWorld()
    }
}

// Run when DOM is fully loaded
document.addEventListener('DOMContentLoaded', displayHelloWorld);
