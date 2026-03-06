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

    // Reference face
    const refFace = await faceapi.fetchImage('https://z-p3-scontent.facc9-1.fna.fbcdn.net/v/t39.30808-6/450627378_8496340887045539_7223598419583182195_n.jpg?stp=cp6_dst-jpg&_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHhCrATEuXUfZQTgETr0fif36cGPFLPANbfpwY8Us8A1tCeKLE2DYU_EQC95hecUeLB-LYgXj6xT3oxw0wFlnOR&_nc_ohc=xL2asswlyBsQ7kNvgGHe1q3&_nc_ht=z-p3-scontent.facc9-1.fna&oh=00_AYDUH2LA2LqQKFNNdM8F-2G422n8NUN8Q5BnDP4TrLx3ww&oe=66DECD37')
    const facessToCheck = await faceapi.fetchImage('https://media.licdn.com/dms/image/v2/D4D03AQG5ECR7J9J_fQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1716235166264?e=1730937600&v=beta&t=95tDfTGjvvq9YLk_Wc5-1lyyzbYshLabPvcY-dZ84lI')

    let refFaceAiData = await faceapi.detectAllFaces(refFace).withFaceLandmarks().withFaceDescriptors()
    let facesTocheckAiData = await faceapi.detectAllFaces(facessToCheck).withFaceLandmarks().withFaceDescriptors()
    //console.log(faceAIData);

    //get canvas and set it on top of image
    // and make it the same size
    const canvas = document.getElementById('canvas');
    faceapi.matchDimensions(canvas,facessToCheck)

    //make face matcher
    let faceMatcher = new faceapi.FaceMatcher(refFaceAiData)
    facesTocheckAiData = faceapi.resizeResults(facesTocheckAiData,facessToCheck)

    // loop through all images you would like to match
    facesTocheckAiData.forEach(face=>{
        const {detection, descriptor} = face
        //make label using faceapi
        let label = faceMatcher.findBestMatch(descriptor).toString()
        console.log(label)
        if(label.includes("unknown")){
            return
        }
        let options ={label: "Eric Asomah"}
        const drawBox = new faceapi.draw.DrawBox(detection.box, options)
        drawBox.draw(canvas)
    })
}

run()