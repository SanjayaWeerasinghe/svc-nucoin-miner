

const ErrorMessages = {
    COMMON_VALIDATION_ERROR: {
        MAX_LENGTH_ERROR: (key, character) => `${key} must be lesser than ${character} characters`,
        MIN_LENGTH_ERROR: (key, character) => `${key} must be greater than ${character - 1} characters`,
        INVALID_DATA_TYPE: (value, expectedType) => `${value} value must be of type ${expectedType}`,
        //Common Error
        KEY_MISSING: (key) => `${key} key is missing`,
        EMPTY_VALUE: (value) => `${value} cannot be empty`,
        VALUE_MUST_BE_STRING: (value) => `The ${value} must be string`,
        STRING_MAX_LENGTH: (key, length) => `${key} must be lesser than equal to ${length} characters.`,
        MIN_MAX_LENGTH_ERROR: (value, min, max) => `${value} must be greater than ${min} character and less than ${max + 1} characters.`,
        INVALID_VALUE: (value) => `Invalid ${value} value `,
        PARAM_MISSING: (param) => `Required param: ${param} is missing.`,
        VALUE_MUST_BE_INT: "The provided value must be an integer",
        VALUE_MUST_BE_GREATER_THAN_ZERO: "The provided value must be greater than zero",
        ID_NOT_VALID_STRING_PARAM: (key) => `${key} Id not valid.`,
        ID_NOT_VALID_MONGO_KEY: (key) => `${key} Id not valid key.`,
        INVALID_EMAIL: "Email is not valid",
        ENUM_VALUES_REQUIRED: (enumValues) => `The provided value must be one these values ${enumValues}`,
        STRING_MIN_MAX_LENGTH: (key, min, max) => `${key} must be at least ${min} characters and maximum ${max} characters long.`,
        DATA_NOT_FOUND_JOB: (key, purpose) => `No data found when running the Job against the following key ${key} to carry out ${purpose}`,

        BUCKET_UPLOAD_ERROR: "Problem in uploading file to bucket",
        BUCKET_DELETE_ERROR: "Problem in deleting file from bucket",
        BUCKET_READ_ERROR: "Problem in reading file from bucket",
        UNSECURE_PASSWORD: (value) => `Please choose a more secure password. It should be longer than ${value - 1} characters, unique to you and difficult for others to guess.`,
        USER_NOT_FOUND: "We didn't find any user against these credential",
        REQUIRED_FIELD_ERROR: (value) => `Please provide a ${value} value.`,
    },
    MINER: {
        MINER_WALLET_NOT_EXIST: `This wallet is not register as a miner wallet`,

    },

    GENERIC_ERROR: {
        OPERATION_FAIL: (operationName, error) => `${operationName} operation fail.We are facing some internel server issues.Please try again later.${error ? error : ""}`,
        RECORD_NOT_FOUND: (record) => `There is no record found against this : ${record} with could not be found.`,
        INTERNEL_SERVER_ERROR: 'There is some internel server error.Please try again letter',
        NETOWRK_PROBLEM_ERROR: `We are facing some network problem to send email or message.`,

    },

}
export default ErrorMessages
