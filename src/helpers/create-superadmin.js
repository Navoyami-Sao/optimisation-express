import { Roles } from '../enums/index.js';
import User from '../schemas/user.schema.js';
import { envConfig } from '../config/index.js'
import crypto from '../utils/crypto.js';

export async function createSuperAdmin() {
    try {
        const existSuperAdmin = await User.findOne({ role: Roles.SUPERADMIN })
        if (!existSuperAdmin) {
            const superAdmin = await User.create({
                role: Roles.SUPERADMIN,
                phoneNumber: envConfig.SUPERADMIN.PHONE,
                hashedPassword: await crypto.decode(envConfig.SUPERADMIN.PASSWORD)
            })
            console.log('Super admin created successfully', superAdmin);
        }
    } catch (error) {
        console.log('Error on creating superadmin:', error);
    }
}