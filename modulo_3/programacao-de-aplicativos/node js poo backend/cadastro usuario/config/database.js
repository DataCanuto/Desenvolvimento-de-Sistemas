import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(
    'cadastro_usuario',
    'root',
    'cimatec', {
        host: localhost,
        dialect: 'mysql',
        port: 3309,
    }
);

export default sequelize;