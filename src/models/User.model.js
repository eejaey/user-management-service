// Enhanced version adding indexes & stricter validations  

const schema=new mongoose.Schema({
 name:{
 type:String,
 required:[true,"Name field cannot be empty"],
 minlength:[3,"Minimum length is three characters"],
 index:true},
 email:{
 type:String,
 unique:[true,"This mail id already registered"],
 lowercase:true},
 passwordHash:{type:String}
},{
 timestamps:{ createdAt:'joinedAt' }
})   