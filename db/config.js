import { Sequelize } from "sequelize";

const sequelize = new Sequelize('test_api', 'diogo', 'Kakashihatake04#', {
    host: 'localhost',
    dialect: 'mysql'
})

export default sequelize;