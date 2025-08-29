class ApiFeature {
    constructor(query, reqQueryString) {
        this.query = query;
        this.reqQueryString = reqQueryString;
    }
    filter() {
        const queryReqObj = { ...this.reqQueryString };
        // REMOVING SPECIAL KEYWORDS FROM REQUEST QUERY
        const excludedFields = ['page', 'sort', 'limit', 'fields'];
        excludedFields.forEach((el) => delete queryReqObj[el]);

        // FIXING THE OBJECTS IN THE REQUEST QUERY
        // ACCORING TO MONGO QUERY
        let queryStr = JSON.stringify(queryReqObj);
        queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `${match}`);

        // FORMING THE QUERY
        this.query = this.query.find(JSON.parse(queryStr));
        return this;
    }

    sort() {
        if (this.reqQueryString.sort) {
            // FIXING THE OBJECTS IN THE REQUEST QUERY
            // ACCORING TO MONGO QUERY
            const sortBy = this.reqQueryString.sort.split(',').join(' ');

            // FORMING THE QUERY
            this.query = this.query.sort(sortBy);
        } else {
            // DEFAULT CASE: ALWAYS SORT BY `createdAt`
            this.query = this.query.sort('-createdAt');
        }
        return this;
    }
    limit() {
        if (this.reqQueryString.fields) {
            // FIXING THE OBJECTS IN THE REQUEST QUERY
            // ACCORING TO MONGO QUERY
            const toSelect = this.reqQueryString.fields.split(',').join(' ');

            // FORMING THE QUERY
            this.query = this.query.select(toSelect);
        } else {
            // DEFAULT CASE: ALWAYS EXLCUDE `__v`
            this.query = this.query.select('-__v');
        }
        return this;
    }
    paginate() {
        // GET PAGE/LIMIT FROM REQUEST
        // AND CONVERT TO NUMBER(INT)
        const page = this.reqQueryString.page * 1 || 1;
        const limit = this.reqQueryString.limit * 1 || 1;

        // COMPUTE SKIP: Skip `skip` number of documents upto `page`
        const skip = (page - 1) * limit;

        // FORMING THE QUERY
        this.query = this.query.skip(skip).limit(limit);
        return this;
    }
}
module.exports = ApiFeature;
