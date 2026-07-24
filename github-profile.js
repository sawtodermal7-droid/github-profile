const username = process.argv[2];

async function main(){
   
if (!username) {
    console.error("error: please provide a GitHub username");
    process.exitCode = 1;
    return;
}

const url = `https://api.github.com/users/${encodeURIComponent(username)}`;

let response;

try {
    response = await fetch(url);
} catch {
    console.error("error: could not reach GitHub");
    process.exitCode = 1;
    return;
}

if (response.status === 404) {
    console.error(`error: GitHub user not found: ${username}`);
    process.exitCode = 1;
    return;
}

if (!response.ok) {
    console.error(`error: GitHub request failed with status ${response.status}`);
    process.exitCode = 1;
    return;
}

const data = await response.json();
console.log(`Name: ${data.name || "not set"}`);
console.log(`Username: ${data.login}`);
console.log(`Profile: ${data.html_url}`);
console.log(`Public repos: ${data.public_repos}`);
console.log(`Followers: ${data.followers}`);
}

await main()