import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    mobile: { type: String },
    role: { type: String, default: 'user' }, // 'admin' or 'user'
}, { timestamps: true });

const BusSchema = new mongoose.Schema({
    name: { type: String, required: true },
    company: { type: String, required: true }, // Bus Company Name
    number: { type: String, required: true },
    seats: { type: Number, required: true },
    price: { type: Number, required: true },
    from: { type: String, required: true }, // Origin City
    to: { type: String, required: true },   // Destination City
    departureTime: { type: String },
    image: { type: String },
    description: { type: String },
}, { timestamps: true });

const ContactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
}, { timestamps: true });

const OrderSchema = new mongoose.Schema({
    user: { type: String },
    name: { type: String, required: true },
    cnic: { type: String, required: true }, // Added CNIC/ID Number
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    city: { type: String, required: true },
    busId: { type: String }, // Changed to String to support mock IDs
    from: { type: String, required: true },
    to: { type: String, required: true },
    travelDate: { type: Date, required: true },
    travelTime: { type: String }, // Specific time slot
    seats: { type: [Number] }, // Array of seat numbers
    seatDetails: { type: [{ seat: Number, gender: String }] }, // Detailed seat info
    status: { type: String, default: 'pending' }, // pending, paid, confirmed, completed
    paymentMethod: { type: String }, // easypaisa, jazzcash
    paymentDetails: { type: String }, // Transaction ID or Phone
    totalAmount: { type: Number, required: true },
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
export const Bus = mongoose.models.Bus || mongoose.model('Bus', BusSchema);
export const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);
export const Contact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);
