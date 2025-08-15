const animal = {
    type: 'dog',
}

function animalInfo(name) {
    console.log('animal : ' + this.type + ', name : ' + name );
}

// call
animalInfo.call(animal, 'Rosie');


// apply
animal.type = 'cat';
animalInfo.apply(animal, ['Mannu']);

// bind
const boundedAnimalInfo = animalInfo.bind(animal);
boundedAnimalInfo('Chinu');
