module.exports.createUserService = (generateToken, User, bcrypt) => {
    return {
        async getUsers() {
            return await User.find().select('-password');
        },
        async getUserById(id) {
            return await User.findById(id).select('-password');
        },
        async loginUser(email, password) {
            const user = await User.findOne({ email });
            if (!user || user.loginType !== 'local') {
                throw new Error('Invalid credentials');
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                throw new Error('Invalid credentials');
            }

            const token = generateToken({ id: user._id, isAdmin: user.isAdmin });
            const { password: _, ...userData } = user.toObject();

            return { token, user: userData };
        },
        async registerUser({name, email, password, role}) {
            
            const existing = await User.findOne({email});
            if (existing) {
                throw new Error('Email already registered');
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = new User({
                name,
                email,
                password: hashedPassword,
                role
            })

            await user.save()

            const {password: _, ...userData} = user.toObject();
            return {
                userData
            };
        },
        async deleteUser(id) {
            const deletedUser = await User.findByIdAndDelete(id)
            if(!deletedUser) {
                throw new Error('User not found')
            }
            return deletedUser
        },
        async loginUserWithGoogle(user) {
            const token = generateToken({ id: user._id, role: user.role});
            const {password: _, ...userData} = user.toObject();

            return {token, user: userData };
        },
        async updateUser(id, updates) {
            if (updates.password) {
                updates.password = await bcrypt.hash(updates.password, 10)
            }

            const user = await User.findByIdAndUpdate(id, updates, {
                new: true,
                runValidators: true
            }).select('-password')

            if(!user){
                throw new Error ('User not found')
            }

            return user;
        }
    };
}
