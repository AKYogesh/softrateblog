const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['admin', 'editor', 'author'],
    default: 'admin'
  },
  avatar: {
    type: String,
    default: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5kJOOywsCEAfNASX2Y64jL-LvptSxw9nZfXB2ct1N84Whtyh5jgbe-Q-RsHkJb5wGZCTb6b5J5Mmf_cfXdfOPtWNS0bJeMHjP-aE6_ddTJIOHwO07mtKFE6lliozhdGalR-7PPy_ympfeFlNELTi_QmGzHVLBPqeX7pbbn_gvGJBKqpAUgBEgqw74b05pkfDbHNzkE6WaYX758V-eYcxUd8R7MHFZvg0_3MZnkgw'
  }
}, {
  timestamps: true
});

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

UserSchema.methods.toSafeJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

module.exports = mongoose.model('User', UserSchema);
