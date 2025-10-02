require('dotenv').config();
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});


const { Schema } = mongoose;

const personSchema = new Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

Person = mongoose.model("Person", personSchema);

const createAndSavePerson = (done) => {
  const jane = new Person({
    name: "Jane Doe",
    age: 25,
    favoriteFoods: ["pizza", "pasta"]
  });

  jane.save((err, data) => {
    if(err) return done(err);
    done(null, data);
  });
};

const arrayOfPeople = [
  { name: "John", age: 30, favoriteFoods: ["burrito", "salad"] },
  { name: "Mary", age: 22, favoriteFoods: ["pizza", "pasta"] },
  { name: "Mike", age: 40, favoriteFoods: ["burger", "fries"] }
];

createManyPeople(arrayOfPeople, (err, people) => {
  if(err) return console.log(err);
  console.log("People created:", people);
});

findPeopleByName("John", (err, people) => {
  if(err) return console.log(err);
  console.log("People found:", people);
});

findOneByFood("pizza", (err, person) => {
  if(err) return console.log(err);
  console.log("Person found:", person);
});
findPersonById("64f2c5a123abcd5678ef9012", (err, person) => {
  if(err) return console.log(err);
  console.log("Person found by ID:", person);
});

const findEditThenSave = (personId, done) => {
  const foodToAdd = "hamburger";

  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    person.favoriteFoods.push(foodToAdd);
    person.save((err, updatedPerson) => {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if(err) return done(err);
    done(null, data);
  });
};

const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if(err) return done(err);
    done(null, data);
  });
};

const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if(err) return done(err);
    done(null, data);
  });
};

const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if(err) return done(err);
    done(null, data);
  });
};

const findAndUpdate = (personName, done) => {
  const ageToSet = 20;
  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true },
    (err, updatedDoc) => {
      if(err) return done(err);
      done(null, updatedDoc);
    }
  );
};

findAndUpdate("John", (err, updatedPerson) => {
  if (err) return console.log(err);
  console.log("Updated person:", updatedPerson);
});
removeById("64f2c5a123abcd5678ef9012", (err, deletedPerson) => {
  if (err) return console.log(err);
  console.log("Person removed:", deletedPerson);
});

const removeManyPeople = (done) => {
  const nameToRemove = "Mary";

  Person.remove({ name: nameToRemove }, (err, response) => {
    if (err) return done(err);
    done(null, response);
  });
};

queryChain((err, people) => {
  if(err) return console.log(err);
  console.log("People found:", people);
});

const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if(err) return done(err);
    done(null, removedDoc);
  });
};


const queryChain = (done) => {
  const foodToSearch = "burrito";
  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      if(err) return done(err);
      done(null, data);
    });
};

//----- EXPORTS -----
exports.PersonModel = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.createManyPeople = createManyPeople;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;
