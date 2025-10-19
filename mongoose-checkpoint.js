// ======================
//  Mongoose Checkpoint
// ======================

// Import mongoose and dotenv
const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI,) 
    
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Connection error:", err));

// ======================
//  Step 1: Create Schema
// ======================
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

// Create a model (collection = people)
const Person = mongoose.model("Person", personSchema);

// ======================
//  Step 2: Create and Save One Person
// ======================
const createPerson = async () => {
  const person = new Person({
    name: "John Doe",
    age: 30,
    favoriteFoods: ["Pizza", "Pasta"],
  });

  try {
    const result = await person.save();
    console.log("✅ Person saved:", result);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 3: Create Many People
// ======================
const createManyPeople = async () => {
  const arrayOfPeople = [
    { name: "Mary", age: 22, favoriteFoods: ["Burrito", "Salad"] },
    { name: "Ali", age: 28, favoriteFoods: ["Pizza", "Tacos"] },
    { name: "Sara", age: 35, favoriteFoods: ["Burrito", "Sushi"] },
  ];

  try {
    const result = await Person.create(arrayOfPeople);
    console.log("✅ Many people created:", result);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 4: Find All People by Name
// ======================
const findPeopleByName = async (personName) => {
  try {
    const result = await Person.find({ name: personName });
    console.log(`✅ People named ${personName}:`, result);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 5: Find One by Favorite Food
// ======================
const findOneByFood = async (food) => {
  try {
    const result = await Person.findOne({ favoriteFoods: food });
    console.log(`✅ Person who likes ${food}:`, result);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 6: Find by ID
// ======================
const findPersonById = async (personId) => {
  try {
    const result = await Person.findById(personId);
    console.log("✅ Person found by ID:", result);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 7: Classic Update (Find, Edit, Save)
// ======================
const updateFavoriteFoods = async (personId) => {
  try {
    const person = await Person.findById(personId);
    person.favoriteFoods.push("Hamburger");
    const updated = await person.save();
    console.log("✅ Updated favorite foods:", updated);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 8: findOneAndUpdate
// ======================
const updatePersonAge = async (personName) => {
  try {
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true }
    );
    console.log("✅ Updated person age:", updatedPerson);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 9: Delete by ID
// ======================
const deletePersonById = async (personId) => {
  try {
    const deleted = await Person.findByIdAndRemove(personId);
    console.log("✅ Deleted person:", deleted);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 10: Delete Many
// ======================
const deleteManyMary = async () => {
  try {
    const result = await Person.deleteMany({ name: "Mary" });
    console.log("✅ Deleted Marys:", result);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Step 11: Chain Query Helpers
// ======================
const chainQuery = async () => {
  try {
    const result = await Person.find({ favoriteFoods: "Burrito" })
      .sort({ name: 1 })
      .limit(2)
      .select("-age")
      .exec();
    console.log("✅ People who like Burrito:", result);
  } catch (err) {
    console.error(err);
  }
};

// ======================
//  Run any function to test
// ======================

// Uncomment one at a time to test
// createPerson();
// createManyPeople();
// findPeopleByName("Mary");
// findOneByFood("Pizza");
// findPersonById("YOUR_ID_HERE");
// updateFavoriteFoods("YOUR_ID_HERE");
// updatePersonAge("Ali");
// deletePersonById("YOUR_ID_HERE");
// deleteManyMary();
// chainQuery();
