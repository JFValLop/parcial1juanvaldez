module.exports = {
  HOST: "ep-broad-brook-ay6w83gg-pooler.c-5.us-east-2.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_QK84nIxtWsUL",
  DB: "neondb",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};