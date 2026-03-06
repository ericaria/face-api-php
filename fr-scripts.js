console.log(faceapi)

const run = async()=>{
    //we need to load our models
    //loading the models is going to use await
    await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri('./models'),
        faceapi.nets.faceLandmark68Net.loadFromUri('./models'),
        faceapi.nets.faceRecognitionNet.loadFromUri('./models'),
        faceapi.nets.ageGenderNet.loadFromUri('./models'),
    ])

    const face1 = document.getElementById('face')
    //Uncomment below if you want to use URL
    //const face1 = await faceapi.fetchImage('https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Elon_Musk_Colorado_2022_%28cropped2%29.jpg/220px-Elon_Musk_Colorado_2022_%28cropped2%29.jpg')
    
    let faceAIData = await faceapi.detectAllFaces(face1).withFaceLandmarks().withFaceDescriptors().withAgeAndGender();
    //console.log(faceAIData);

    //get canvas and set it on top of image
    // and make it the same size
    const canvas = document.getElementById('canvas');
    canvas.style.left =face1.offsetLeft
    canvas.style.top =face1.offsetTop
    canvas.height = face1.height
    canvas.width =  face1.width

    //draw the bounding box on image
    faceAIData = faceapi.resizeResults(faceAIData, face1)
    faceapi.draw.drawDetections(canvas,faceAIData)

    //Let AI gues age and gender
    faceAIData.forEach(face=>{
        const {age, gender, genderProbability} = face
        const genderText =`${gender}-${genderProbability}`
        const ageText = `${Math.round(age)} Years`
        const textField = new faceapi.draw.DrawTextField([genderText, ageText],face.detection.box.bottomLeft);
        textField.draw(canvas)
    })

    //Do Face Recognition


}

run()