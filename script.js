let customization_data = {};
let ownTeam;
let roster;
let regionTeams = [];
let regionSchedule = [];
let developersChoice = false;
let currentOpponent = [];
let weekNumber = 0;
let weeklyChallenges_RS = ["none", "none", "none"]

// Retrieves data from customization.json
async function retrieveJSON() {
    try {
        const response = await fetch('customization.json');
        if (!response.ok) {
            throw new Error(`Error for JSON customization data! Status: ${response.status}`);
        } else {
            customization_data = await response.json( );
        }
    } catch (error) {
        console.error('Failed to load JSON customization data', error);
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

// Retrieves a team name/colors
function getTeam(choice) {
    if (choice == "random") {
        choice = String(Math.floor(Math.random() * 50) + 1);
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
            roster.push(name)
        }
    }
    return roster;
}

// Asks for prompt of choice/random team & updates team info to HTML
async function displayTeam() {
    await retrieveJSON();
    let input = prompt('Please enter a team name, a number between 1-50, or the word "random". Not following this will give you a random team.')
    if (input) {
        if (input === "random") {
            ownTeam = getTeam("random");   
        } else if (Number(input) >= 1 && Number(input) <= 50) {
            ownTeam = getTeam(input);
        } else if (input == "you know me") {
            developersTeam();
        } else {
            let foundEntry = Object.entries(customization_data.teams).find(function(entry) {
                let team = entry[1];
                return team.name.toLowerCase().includes(inputInLowerCase);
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
        roster[0] = "Robert Duckington";
        roster[1] = "Richard Duckington";
    }
    document.getElementById("QB").innerText = roster[0];
    document.getElementById("RB").innerText = roster[1];
    document.getElementById("WR1").innerText = roster[2];
    document.getElementById("WR2").innerText = roster[3];
    document.getElementById("TE").innerText = roster[4];
    document.getElementById("OL").innerText = roster[5];
    document.getElementById("DL").innerText = roster[6];
    document.getElementById("LB").innerText = roster[7];
    document.getElementById("CB").innerText = roster[8];
    document.getElementById("S").innerText = roster[9];
    document.getElementById("K").innerText = roster[10];
    document.getElementById("SB1").innerText = roster[11];
    document.getElementById("SB2").innerText = roster[12];
    document.getElementById("SB3").innerText = roster[13];
    document.getElementById("SB4").innerText = roster[14];
    document.getElementById("SB5").innerText = roster[15];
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
}

// This sets up for a new regular season week
function startOfNewRSWeek() {
    weekNumber++;
    currentOpponent = regionSchedule[weekNumber - 1];
    document.getElementById("currentOpponent").innerText = currentOpponent["name"];
    // createWeeklyChallengesRS();
    // winIndex();
}

// This creates the regular season weekly challenges and displays them
function createWeeklyChallengesRS() {
    let weeklyChallengesRS_choice1 = Math.floor(Math.random() * 100) + 1;
    let weeklyChallengesRS_choice2 = Math.floor(Math.random() * 100) + 1;
    let weeklyChallengesRS_choice3 = Math.floor(Math.random() * 100) + 1;
    let numOfWeeklyChallengesRS = Math.floor(Math.random() * 100) + 1; // 50% chance for 1, 35% chance for 2, and 15% chance for 3 challenges to deal with
    let weeklyChallengesRS_type = [];
    if (weeklyChallengesRS_choice1 == 1) {
        weeklyChallengesRS_type.push("budgetChange");
    } else if (weeklyChallengesRS_choice1 > 1 && weeklyChallengesRS_choice1 <= 25) {
        weeklyChallengesRS_type.push("adaptabilityChoice");
    } else {
        weeklyChallengesRS_type.push("studentProblem");
    }
    if (numOfWeeklyChallengesRS > 50) {   
        if (weeklyChallengesRS_choice2 <= 15) {
            weeklyChallengesRS_type.push("adaptabilityChoice");
        } else {
            weeklyChallengesRS_type.push("studentProblem");
        }
        if (numOfWeeklyChallengesRS > 85) {       
        if (weeklyChallengesRS_choice3 <= 85) {
            weeklyChallengesRS_type.push("adaptabilityChoice");
        } else {
            weeklyChallengesRS_type.push("studentProblem");
        }
        }
    }
}

// This decides one's chance of winning/losing
function winIndex() {
    /* Factors: 
    1. Team Happiness
    2. Team Skill (each player)
    3. Student Duties (GPA etc.)
    4. Opponent's Skill (collectively)
    5. Past Performance */
}