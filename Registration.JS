function CheckforUser()
{
    console.log("Checking for user");
    return true;
}

function RegisterUser()
{
    console.log("user registered successfully");
}

module.exports = {
    CheckforUser : CheckforUser,
    RegisterUser : RegisterUser
}