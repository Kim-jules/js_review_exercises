function askForMissingDetails(list) {
    // thank you for checking out the Coding Meetup kata :)
    
    const missingDetailsList = list.filter((user) => {
        let keys = Object.keys(user);
        for (let x = 0; x < keys.length; x++) {
            if (user[keys[x]] === null) {
                return user.question = `Hi, could you please provide your ${keys[x]}.`
            }
        }
    });
    
    return missingDetailsList;
}


let list1 = [
  { firstName: null, lastName: 'I.', country: 'Argentina', continent: 'Americas', age: 35, language: 'Java' },
  { firstName: 'Lukas', lastName: 'X.', country: 'Croatia', continent: 'Europe', age: 35, language: null },
  { firstName: 'Madison', lastName: 'U.', country: 'United States', continent: 'Americas', age: 32, language: 'Ruby' } 
];

console.log(askForMissingDetails(list1));