ar = []
let i = 0
const img = document.getElementById("img")
const h31 = document.getElementById("name")
const h32 = document.getElementById("age")
const h33 = document.getElementById("gender")
const h34 = document.getElementById("loc")
const h35 = document.getElementById("phone")
const error=document.getElementById("error")
const loading=document.getElementById("loading")

let k=0;
if(k==0)
{
    gen()
    k+=1
}

async function gen(params) {



    try {
        const da = await fetch(`https://randomuser.me/api/`)
        const data = await da.json();

        loading.style.display="block";

        console.log(data)
        error.innerText=null
        const user = data.results[0];
        img.src = user.picture.medium;
        h31.innerText = `Name: ${user.name.first} ${user.name.last}`;
        h32.innerText = `Age: ${user.dob.age}`;
        h33.innerText = `Gender: ${user.gender}`;
        h34.innerText = `Location: ${user.location.state}`;
        h35.innerText = `Phone: ${user.phone}`;



        ar.push(
            {
                url: user.picture.large,
                Name: `${user.name.first} ${user.name.last}`,
                Age: `${user.dob.age}`,
                Gender: `${user.gender}`,
                Location: `${user.location.state}`,
                Phone: `${user.phone}`
            }
        )
        i++;

    }
    catch (err) {
        console.log(err)
    }
    finally {
        loading.style.display="none";
    }
}
function prev() {
    if (i > 0) {
        --i;
        img.src = ar[i].url
        h31.innerText = ar[i].Name;
        h32.innerText = ar[i].Age;
        h33.innerText = ar[i].Gender;
        h34.innerText = ar[i].Location;
        h35.innerText = ar[i].Phone;
    }
    else
    {
        error.innerText="Cannot Go Back!"
    }

}