const uploadImage = (req, res, next) => {
    const file = req.file

    if(!file) {
        return res.status(400).json({
            message: "file required!"
        })
    }
    
    return res.status(200).json({
        message: "file successfuly uploaded",
        data: file
    });

}

module.exports = {
    uploadImage
}