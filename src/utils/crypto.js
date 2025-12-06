import { compare, hash } from "bcrypt";

class Crypto {
    async decode(data) {
        const hashedData = await hash(data, 10)
        return hashedData;
    }

    async encode(data, hashedData) {
        const isMath = await compare(data, hashedData);
        return isMath;
    }
}

export default new Crypto();