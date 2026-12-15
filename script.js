let customization_data = {};
let regularseason_data = {}
let ownTeam;
let roster;
let regionTeams = [];
let regionSchedule = [];
let developersChoice = false;
let currentOpponent = [];
let weekNumber = 0;
let weeklyChallengesRS = [];
let budget = 100000;

// Retrieves data from JSON databases
async function retrieveJSON() {
    try {
        const response = await fetch('customization.json');
        if (!response.ok) {
            throw new Error(`Error for JSON customization data! Status: ${response.status}`);
        } else {
            customization_data = await response.json();
        }
    } catch (error) {
        console.error('Failed to load JSON customization data', error);
    }
    try {
        const response = await fetch('regularseason.json');
        if (!response.ok) {
            throw new Error(`Error for JSON regular season data! Status: ${response.status}`);
        } else {
            regularseason_data = await response.json();
        }
    } catch (error) {
        console.error('Failed to load JSON regular season data', error);
    }
}

// Creates a fictionized name
function randomName() {
    const choice1 = Math.floor(Math.random() * customization_data.firstNames.length);
    const choice2 = Math.floor(Math.random() * customization_data.lastNames.length);
    const firstName = customization_data.firstNames[choice1];
    const lastName = customization_data.lastNames[choice2];
    const fullName = firstName + " " + lastName;
    return fullName;
} 

// Retrieves team info
function getTeam(choice) {
    if (choice == "random") {
        choice = String(Math.floor(Math.random() * 51) + 1);
    }
    const team = customization_data.teams[choice];
    team["wins"] = 0;
    team["losses"] = 0;
    team["pointsScored"] = 0;
    team["pointsAllowed"] = 0;
    return team;
}

// Creates a fictionized roster
function randomRoster() {
    let roster = [];
    for (let i = 0; i < 16; i++) {
        const name = randomName();
        if (roster.includes(name)) {
            i--;
        } else {
            let skill = Math.floor(Math.random() * 50) + 50;
            roster.push([name, 100, skill]);
        }
    }
    return roster;
}

// Asks for prompt of choice/random team & updates team info to HTML
async function displayTeam() {
    await retrieveJSON();
    let input = prompt('Please enter a team name, a number between 1-50, or the word "random". Not following this will give you a random team.')
    if (input) {
        input = input.toLowerCase();
        if (input === "random") {
            ownTeam = getTeam("random");   
        } else if (Number(input) >= 1 && Number(input) <= 50) {
            ownTeam = getTeam(input);
        } else if (input == "you know me") {
            developersTeam();
        } else {
            let foundEntry = Object.entries(customization_data.teams).find(function(entry) {
                let team = entry[1];
                return team.name.toLowerCase().includes(input);
            });
            if (foundEntry) {
                let teamNum = foundEntry[0];
                ownTeam = getTeam(teamNum);
            } else {
                ownTeam = getTeam("random");
            }
        }
    } else {    
        ownTeam = getTeam("random");
    }
    if (ownTeam) {
        document.getElementById("ownteam-name").innerText = ownTeam["name"];
        document.getElementById("ownteam-color1").innerText = ownTeam["primary color"];
        document.getElementById("ownteam-color2").innerText = ownTeam["secondary color"];
    }
}

// A function for me, the developer, to easily have my preferences (easter egg)
function developersTeam() {
    ownTeam = getTeam("1");
    roster = randomRoster();
    roster[0] = "Robert Duckington";
    roster[1] = "Richard Duckington";
    developersChoice = true;
}

// Updates roster to HTML
async function displayRandomRoster() {
    await retrieveJSON();
    roster = randomRoster();
    if (developersChoice) {
        roster[0] = ["Robert Duckington", 100, 100];
        roster[1] = ["Richard Duckington", 100, 100];
    }
    document.getElementById("QB").innerText = roster[0][0];
    document.getElementById("RB").innerText = roster[1][0];
    document.getElementById("WR1").innerText = roster[2][0];
    document.getElementById("WR2").innerText = roster[3][0];
    document.getElementById("TE").innerText = roster[4][0];
    document.getElementById("OL").innerText = roster[5][0];
    document.getElementById("DL").innerText = roster[6][0];
    document.getElementById("LB").innerText = roster[7][0];
    document.getElementById("CB").innerText = roster[8][0];
    document.getElementById("S").innerText = roster[9][0];
    document.getElementById("K").innerText = roster[10][0];
    document.getElementById("SB1").innerText = roster[11][0];
    document.getElementById("SB2").innerText = roster[12][0];
    document.getElementById("SB3").innerText = roster[13][0];
    document.getElementById("SB4").innerText = roster[14][0];
    document.getElementById("SB5").innerText = roster[15][0];
}

// This checks if everything was done for setup.html
function checkForSetupFinish() {
    if (ownTeam && roster && roster.length > 0) {
        createRegion();
        window.location.href = 'regularseason.html';
    } else {
        alert("Please choose team name/color scheme & roster before moving on!");
    }
}

// This creates the regional opponents along with the regional schedule
function createRegion() {
    let regionNames = []
    for (let i = 0; i < 15; i++) {
        let regionTeam = getTeam("random");
        regionTeam["roster"] = randomRoster();
        regionTeam["skill"] = Math.floor(Math.random() * 20) + 1;
        regionTeam["luck"] = Math.floor(Math.random() * 5) + 1;
        if (regionTeam["name"] != ownTeam["name"] && !regionNames.includes(regionTeam["name"])) { 
            regionNames.push(regionTeam["name"])
            regionTeams.push(regionTeam);
        } else {
            i--;
        }
    }
    for (let k = 0; k < 12; k++) {
        let randomNum = Math.floor(Math.random() * 14);
        let team = regionTeams[randomNum];
        if (regionSchedule.includes(team)) {
            k--;
        } else {
            regionSchedule.push(team)
        }
    }
    startOfNewRSWeek();
}

// This sets up for a new regular season week
function startOfNewRSWeek() {
    weekNumber++;
    document.getElementById("weekNumber").innerText = weekNumber;
    currentOpponent = regionSchedule[weekNumber - 1];
    document.getElementById("currentOpponent").innerText = currentOpponent["name"];
    // createWeeklyChallengesRS_output();
    // winIndex();
}

// This creates the regular season weekly challenges and displays them - not finished
function createWeeklyChallengesRS_output() {
    let weeklyChallengesRS_choice1 = Math.floor(Math.random() * 100) + 1;
    let weeklyChallengesRS_choice2 = Math.floor(Math.random() * 100) + 1;
    let weeklyChallengesRS_choice3 = Math.floor(Math.random() * 100) + 1;
    let numOfWeeklyChallengesRS = Math.floor(Math.random() * 100) + 1; // 75% chance for 1, 20% chance for 2, and 5% chance for 3 challenges to deal with
    let weeklyChallengesRS_type = [];
    if (weeklyChallengesRS_choice1 == 1) {
        weeklyChallengesRS_type.push("budgetChange");
    } else if (weeklyChallengesRS_choice1 > 1 && weeklyChallengesRS_choice1 <= 25) {
        weeklyChallengesRS_type.push("adaptabilityChoice");
    } else {
        weeklyChallengesRS_type.push("studentProblem");
    }
    if (numOfWeeklyChallengesRS > 75) {   
        if (weeklyChallengesRS_choice2 <= 15) {
            weeklyChallengesRS_type.push("adaptabilityChoice");
        } else {
            weeklyChallengesRS_type.push("studentProblem");
        }
        if (numOfWeeklyChallengesRS > 95) {       
            if (weeklyChallengesRS_choice3 <= 85) {
                weeklyChallengesRS_type.push("adaptabilityChoice");
            } else {
                weeklyChallengesRS_type.push("studentProblem");
            }
        }
    }
    for (let challengeType in weeklyChallengesRS_type) {
        if (challengeType == "budgetChange") {
            let challengeRandomizer = Math.floor(Math.random * 5) + 1;
            if (challengeRandomizer == 3) {
                weeklyChallengesRS = regularseason_data["weeklyTasks"["biggerDecrease"]];
                challenges.push("biggerDecrease");
            } else {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["decrease"]]);
                challenges.push("decrease");
            }
        } else if (challengeType == "studentProblem") {
            let challengeRandomizer = Math.floor(Math.random * 25) + 1;
            if (challengeRandomizer <= 2) {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["discipline1"]]);
                challenges.push("discipline1");
            } else if (challengeRandomizer <= 4) {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["discipline2"]]);
                challenges.push("discipline2");
            } else if (challengeRandomizer <= 6) {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["discipline3"]]);
                challenges.push("discipline3");
            } else if (challengeRandomizer <= 8) {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["discipline4"]]);
                challenges.push("discipline4");
            } else if (challengeRandomizer <= 10) {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["discipline5"]]);
                challenges.push("discipline5");
            } else if (challengeRandomizer <= 18) {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["sick"]]);
                challenges.push("sick");
            } else if (challengeRandomizer <= 23) {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["minorInjury"]]);
                challenges.push("minorInjury");
            } else {
                weeklyChallengesRS.push(regularseason_data["weeklyTasks"["majorInjury"]]);
                challenges.push("majorInjury");
            }
        } else if (challengeType == "adaptabilityChoice") { 
            let challengeRandomizer = Math.floor(Math.random * 5) + 1;
            if (challengeRandomizer == 1) {
                weeklyChallengesRS = regularseason_data["weeklyTasks"["otherSports"]];
                challenges.push("otherSports");
            } else if (challengeRandomizer == 2) {
                weeklyChallengesRS = regularseason_data["weeklyTasks"["schoolPolicy"]];
                challenges.push("schoolPolicy");
            } else if (challengeRandomizer == 3) {
                weeklyChallengesRS = regularseason_data["weeklyTasks"["badWeather"]];
                challenges.push("badWeather");
            } else if (challengeRandomizer == 4) {
                weeklyChallengesRS = regularseason_data["weeklyTasks"["brokenEquipment"]];
                challenges.push("brokenEquipment");
            } else {
                weeklyChallengesRS = regularseason_data["weeklyTasks"["demandForBreak"]];
                challenges.push("demandForBreak");
            }
        }
    }
    // createWeeklyChallengesRS_logic(challenges);
}

// This has the logic for the regular season weekly challenges
function createWeeklyChallengesRS_logic(challenges) {
    // This will have the logic for each challenge as needed
    for (let challenge in challenges) {
        if (challenge == "decrease") {
            budget = budget * 0.95;
        } else if (challenge == "biggerDecrease") {
            budget = budget * 0.9;
        }
    }
}

// This decides one's chance of winning/losing
function winIndex() {
    // Five factors decide win index
    let overallTeamHappiness = Math.floor((0 /* will change later to sum of players' happiness */) / 16); // factor #1
    let overallTeamSkill = Math.floor((0 /* will change later to sum of players' skill */) / 16); // factor #2 (#3 --> weekly challenges impact #1 & #2)
    let opponentSkill; // factor #4
    let pastPerformanceIndex; // factor #5
    // Two overarching factors
    let teamPerformance = (overallTeamHappiness * overallTeamSkill) / 100;
    let difficulty = (overopponentSkillallTeamHappiness * pastPerformanceIndex) / 100; 
}

// This displays the news in the news tab
function displayNews() {
    let news_bestTeam = regularseason_data["news"["bestTeam"[Math.floor(Math.random * 2)]]];
    let news_randomTeam = regularseason_data["news"["randomTeam"[Math.floor(Math.random * 2)]]];
    let news_school = regularseason_data["news"["school"[Math.floor(Math.random * 7)]]];
    document.getElementById("news_bestTeam").innerText = news_bestTeam;
    document.getElementById("news_randomTeam").innerText = news_randomTeam;
    document.getElementById("news_school").innerText = news_school;
}

// This function is the first of two that helps with storage --> fetches from storage
function loadGame() {
    if (localStorage.getItem('ownTeam') !== null) ownTeam = JSON.parse(localStorage.getItem('ownTeam'));
    if (localStorage.getItem('roster') !== null) roster = JSON.parse(localStorage.getItem('roster'));
    if (localStorage.getItem('regionTeams') !== null) regionTeams = JSON.parse(localStorage.getItem('regionTeams'));
    if (localStorage.getItem('regionSchedule') !== null) regionSchedule = JSON.parse(localStorage.getItem('regionSchedule'));
    if (localStorage.getItem('currentOpponent') !== null) currentOpponent = JSON.parse(localStorage.getItem('currentOpponent'));
    if (localStorage.getItem('weeklyChallengesRS') !== null) weeklyChallengesRS = JSON.parse(localStorage.getItem('weeklyChallengesRS'));
    if (localStorage.getItem('weekNumber') !== null) weekNumber = JSON.parseInt(localStorage.getItem('weekNumber'));
    if (localStorage.getItem('budget') !== null) budget = JSON.parseInt(localStorage.getItem('budget'));
    if (localStorage.getItem('developersChoice') !== null) developersChoice = JSON.parse(localStorage.getItem('developersChoice'));
}

// This function is the second of two that helps with storage --> updates storage
function saveGame() {
    localStorage.setItem('ownTeam', JSON.stringify(ownTeam));
    localStorage.setItem('roster', JSON.stringify(roster));
    localStorage.setItem('regionTeams', JSON.stringify(regionTeams));
    localStorage.setItem('regionSchedule', JSON.stringify(regionSchedule));
    localStorage.setItem('currentOpponent', JSON.stringify(currentOpponent));
    localStorage.setItem('weeklyChallengesRS', JSON.stringify(weeklyChallengesRS));
    localStorage.setItem('weekNumber', weekNumber);
    localStorage.setItem('budget', budget);
    localStorage.setItem('developersChoice', JSON.stringify(developersChoice));
}

loadGame();
setInterval(saveGame, 1000);