const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET 

exports.jwtAuthMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    const token = authHeader && authHeader.split(' ')[1]; // Bearer 

    if(!token){
        return res.status(401).json({message: "Access denied. No token provided."})
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if(err){
            return res.status(401).json({message: "Invalid token"})
        }
        req.user = decoded;
        next();
    })
}

exports.isOrganizer = (req, res, next) => {
    if(req.user && req.user.role === "organizer"){
        next();
    }else{
        return res.status(403).json({message: "Access denied. Organizer role required."})
    }
}