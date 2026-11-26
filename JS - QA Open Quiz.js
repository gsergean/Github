function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function openPages() {
    const prefix = 'https://www.quizarchief.be/quiz/';

    if (window.location.href.startsWith(prefix)) {
        console.log('This is a QuizrArchief page');
    } else {
        console.log('Different page');
	window.alert("No QuizArchief Page");
	return;
    }

    //find the DIV element with content "Pagina's"
    const element = [...document.querySelectorAll('div')].find(div => div.textContent.trim() === "Pagina's");

    //Get the "rondes"
    const rondes = element.nextElementSibling.querySelectorAll('div.btn-group[role="group"][aria-label="a"] > a');

    //const urls = [
    //    'https://www.google.com',
    //    'https://www.microsoft.com',
    //    'https://www.sap.com'
    //];
    const urls = [];

    //Get all the href values from the "rondes" <nodelist> and push them in the "urls" <Array>
    rondes.forEach(element => {
        urls.push(element['href']);
    });

    console.log(urls);

    //Remove the first element of the "urls" <Array>
    urls.shift();

    console.log(urls);

    let txt1 = urls.join('\n');
    txt1 = "Opening " + urls.length.toString() + " Urls" + "\n" + txt1 + "\n" + "Press a button! Either OK or Cancel.";
    if (confirm(txt1) == true) {
      // Create tabs immediately to reduce popup blocking
      const tabs = urls.map(() =>
        window.open('about:blank', '_blank')
      );

      console.log(tabs);

      for (let i = 0; i < urls.length; i++) {
          if (!tabs[i]) {
            console.warn(`Tab ${i + 1} was blocked`);
            continue;
          }

          // Random integer between 150 and 360
          const seconds = Math.floor(Math.random() * 211) + 150;

          console.log(
            `Waiting ${seconds} seconds before opening ${urls[i]}`
          );

          await sleep(seconds * 1000);

          tabs[i].location.href = urls[i];
      }
    } else {
	return;
    }

}	//End Function openPages

openPages();

console.log("End");
