from django.urls import path
from . import views

urlpatterns = [
    path("", views.HomeView.as_view(), name="home"),
    path("about/", views.AboutView.as_view(), name="about"),
    path("solutions/", views.SolutionsView.as_view(), name="solutions"),
    path("contact/", views.ContactView.as_view(), name="contact"),
    
    # Products
    path("products/", views.ProductsView.as_view(), name="products"),
    path("products/ac-chargers/", views.ACChargersView.as_view(), name="ac_chargers"),
    path("dc-chargers/", views.DCChargersView.as_view(), name="dc_chargers"),
    

    # Links
    path("franchise/", views.FranchiseView.as_view(), name="franchise"),
    path("roi/", views.ROIView.as_view(), name="roi"),
    path("news/", views.NewsView.as_view(), name="news"),
]
