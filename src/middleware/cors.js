import cors from 'cors';

const corsOptions = {
    origin: "*",
    credentials: true, // access-control-allow-credentials:true
    optionSuccessStatus: 200,
};

export default (app) => {
    app.use(cors(corsOptions));
}