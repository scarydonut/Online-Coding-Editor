const codetextarea =document.getElementById('code');
const highlightedcode =document.getElementById('highlighted-code');
const outputframe =document.getElementById('output-frame');

codetextarea.addEventListener('input',()=>{
    highlightedcode.textContent = codetextarea.value;
    Prism.highlightElement(highlightedcode);
});

function runCode(){
    const code = codetextarea.value;
    const blob = new Blob([`
        <!DOCTYPE html>
        <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>
            Output
        </title>
        <style>body{font-family:Arial,sans-serif;}</style>
    </head>
    <body>
    <script>${code}<\/script>
    </body>
    </html>
    `],{type:'text/html' });
    outputframe.src = URL.createObjectURL(blob);
}
function clearCode(){
    codetextarea.value='';
    highlightedcode.textContent='';
    outputframe.src='';
}