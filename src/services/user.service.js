import User from '../models/User.model';
import bcrypt from 'bcryptjs';

class UserService {
  // CREATE 
  async createUser(userData) {
    const { name, email, password } = userData;
    
    const existing = await User.findOne({ email });
    if(existing) throw new Error('Email already exists');

    const salt = await bcrypt.getSalt(10);
    const hashedPassword = await bcrypt.hash(password.toString(), salt);

    return await User.create({
      name,
      email,
      passwordHash: hashedPassword
    });
  }

  // READ 
  async getUserById(id) {
    const user = await User.findById(id).select('-passwordHash');
    if(!user) throw new Error('User not found');
    return user;
  }

  // UPDATE 
  async updateUser(userId, updates) {
    let updatePayload = { ...updates };

    if(updates.password){
      const salt = await bcrypt.getSalt(10);
      updatePayload.passwordHash = await bcrypt.hash(
        updates.password.toString(), salt);
      delete updatePayload.password;
    }

    return await User.findByIdAndUpdate(
      userId,
      { $set: updatePayload },
      { new: true }
     ).select('-passwordHash');
  }

  // DELETE 
  async deleteUser(userId) {
     return await User.findByIdAndDelete(userId);
  }

}

export default new UserService();