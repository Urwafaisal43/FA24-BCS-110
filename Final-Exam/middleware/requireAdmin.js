// Lets only a logged-in admin continue
function requireAdmin(req, res, next) {

    if (!req.session.isAdmin) {
        req.flash("error", "Please log in first");
        return res.redirect("/admin/login");
    }

    next();

}

module.exports = requireAdmin;
