from django.views.generic import TemplateView

class HomeView(TemplateView): template_name = "home.html"
class AboutView(TemplateView): template_name = "about.html"
class SolutionsView(TemplateView): template_name = "solutions.html"
class ContactView(TemplateView): template_name = "contact.html"

# Products
class ProductsView(TemplateView): template_name = "products/products.html"
class ACChargersView(TemplateView): template_name = "products/ac_chargers.html"
class DCChargersView(TemplateView): template_name = "products/dc_chargers.html"

# Links
class FranchiseView(TemplateView): template_name = "links/franchise.html"
class ROIView(TemplateView): template_name = "links/roi.html"
class NewsView(TemplateView): template_name = "links/news.html"
