import { DataTypes } from "sequelize";

import db from '../db/config.js'

const User = db.define('User', {
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false,
    }
})

export default User;
