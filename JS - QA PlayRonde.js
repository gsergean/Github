function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function processVragen() {
	const divs = document.querySelectorAll('div[id^="vragenrij_"]');
	const l = divs.length;

	debugger;

	for (let i = 0; i < l; i++) {

		var bIfWait = processVraag(divs.item(i));
		
		if (bIfWait) {
			var millisecs = randomGetal(4, 10) * 1000;
			console.log(`Waiting ${millisecs} ms...`);
			await sleep(millisecs);
		}
	}
	console.log('Done');
}

async function processVraag(Vraag) {
	var bWait = false;
	const VraagID = Vraag.id.substring(10);
	console.log('---> Vraag: ' + VraagID);
	//console.log(Vraag.innerText);

	//await sleep(1000);

	// DIV poll_xxx ophalen
	const pollDiv = Vraag.querySelector("div#poll_" + VraagID);
	
	// Rating-ID opbouwen
	const ratingID = "mainrating_" + VraagID;
	//console.log(ratingID);

	// Span ophalen
	const ratingSpan = Vraag.querySelector("span#"+ratingID);

	const ifAnswered = Vraag.querySelector("button#clicktoshow_" + VraagID).firstChild.textContent.trim();
	
	//debugger;
	
	if (ratingSpan) {
		const rating = ratingSpan.textContent.trim();
		console.log("Rating="+rating);

		// Formaat: <score>/5 (<aantal>)	
		const match = rating.match(/^([^/]+)\/([^(]+)\(([^)]+)\)$/);

		if (match) {
			const eersteDeel = match[1];
			const tweedeDeel = match[2];
			const derdeDeel = match[3];

			//console.log("1e deel="+eersteDeel);
			//console.log("2e deel="+tweedeDeel);
			//console.log("3e deel="+derdeDeel);

			const ratingScore = parseFloat(match[1]);
			const aantalScores = parseFloat(match[3]);

			if (ifAnswered != "Beantwoord") {
				let bWait = true;

				if (aantalScores >= 3) {
					console.log("Aantal Scores groter of gelijk aan 3");
					if (ratingScore < 2.75) {
						console.log("Score kleiner dan 2.75");
				
						if (pollDiv) {
							// Eerste button-input onder deze div ophalen met value "Wist ik"	
							const bWistIk = pollDiv.querySelector('input[type="button"][value="Wist ik"].btn-success');
							if (bWistIk) {
								console.log("Wist ik");
								//Click the button
								bWistIk.click();
								//console.log("Button Wist ik geklikt:");
							}
						}
					} else {
						console.log("Score groter of gelijk aan 2.75");
					
						if (pollDiv) {
							// Eerste button-input onder deze div ophalen met value "Wist ik niet"	
							const bWistIkNiet = pollDiv.querySelector('input[type="button"][value="Wist ik niet"].btn-danger');
							if (bWistIkNiet) {
								console.log("Wist ik niet");
								//Click the button
								bWistIkNiet.click();
								//console.log("Button Wist ik niet geklikt:");
							}
						}
					}
				} else {
					console.log("Aantal Scores kleiner dan 3 ==> Don't answer");
					const vraagText = Vraag.querySelector("div > div.panel-body").firstElementChild.textContent;
					const antwoordText = Vraag.querySelector("div#show_" + VraagID + " > B").innerText;
					const antwoord = prompt("Rating=" + ratingScore + " - " + antwoordText + '\n' + vraagText + "\nWist ik?");
					console.log("Mijn Antwoord " + antwoord);
					if (!antwoord) {
						if (pollDiv) {
							// Eerste button-input onder deze div ophalen met value "Wist ik niet"	
							bWistIkNiet = pollDiv.querySelector('input[type="button"][value="Wist ik niet"].btn-danger');
							if (bWistIkNiet) {
								console.log("Wist ik niet");
								//Click the button
								bWistIkNiet.click();
								//console.log("Button Wist ik niet geklikt:");
							}
							ratingScore = 3;
						}
					} else {
						if (pollDiv) {
							if (isNaN(antwoord)){
								//Anwoord is Alfanumeric
								if (String(antwoord).toUpperCase() == "J" || String(antwoord).toUpperCase() == "Y"){
									//Answer = J or Y =+> Wist ik
									ratingScore = 2;
									// Eerste button-input onder deze div ophalen met value "Wist ik"	
									bWistIk = pollDiv.querySelector('input[type="button"][value="Wist ik"].btn-success');
									if (bWistIk) {
										console.log("Wist ik");
										//Click the button
										bWistIk.click();
										//console.log("Button Wist ik geklikt:");
									}
								} else {
									// Eerste button-input onder deze div ophalen met value "Wist ik niet"	
									bWistIkNiet = pollDiv.querySelector('input[type="button"][value="Wist ik niet"].btn-danger');
									if (bWistIkNiet) {
										console.log("Wist ik niet");
										//Click the button
										bWistIkNiet.click();
										//console.log("Button Wist ik niet geklikt:");
									}
									ratingScore = 3;
								}
							} else {
								//Anwoord is Numeric
								if (Math.abs(antwoord) >= 3){
									// Eerste button-input onder deze div ophalen met value "Wist ik niet"	
									bWistIkNiet = pollDiv.querySelector('input[type="button"][value="Wist ik niet"].btn-danger');
									if (bWistIkNiet) {
										console.log("Wist ik niet");
										//Click the button
										bWistIkNiet.click();
										//console.log("Button Wist ik niet geklikt:");
									}
								} else {
									// Eerste button-input onder deze div ophalen met value "Wist ik"	
									bWistIk = pollDiv.querySelector('input[type="button"][value="Wist ik"].btn-success');
									if (bWistIk) {
										console.log("Wist ik");
										//Click the button
										bWistIk.click();
										//console.log("Button Wist ik geklikt:");
									}
								}
								ratingScore = Math.min(Math.abs(antwoord), 5);
							}
						}
					}
				}
			}
			
			if (Vraag.querySelector("span#mainratingm_" + VraagID).style['display'] == '') {
				//Beoordelen Moeilijkheid vraag
				const millisecs = randomGetal(3, 6) * 1000;
				await sleep(millisecs);
				const rate = Math.ceil(ratingScore);
				Vraag.querySelector("form#rating_" + VraagID + " > input#ratevraag" + rate + "_" + VraagID).click();
				let bWait = true;
			}

		}
	}

	console.log('Einde Vraag '+Vraag.id);
	return bWait;
}

function randomGetal(min, max) {
	//willekeurig geheel getal terug tussen <min< en <max> (inclusief).
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

processVragen();
