from django.urls import path
from . import views

urlpatterns = [
    path('', views.login_view, name='login'),
    path('dashboard/', views.dashboard_view, name='dashboard'),
    path('upload/', views.upload_view, name='upload'),
    path('logout/', views.logout_view, name='logout'),
    path('export-pdf/', views.export_pdf_view, name='export_pdf'),
    
    # Rute Baru sesuai struktur yang kita sepakati
    path('inventory-list/', views.inventory_list_view, name='inventory_list'),
    path('inventory-detail/<int:item_id>/', views.inventory_detail_view, name='inventory_detail'),
]