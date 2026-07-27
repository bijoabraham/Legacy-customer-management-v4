using CustomersWebDemo.Models;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

using System.Linq;
using System.Web;

namespace CustomersWebDemo.DbAccess
{
    public class CustomerConfiguration : IEntityTypeConfiguration<Customer>
    {
        public void Configure(EntityTypeBuilder<Customer> builder)
        {
            ToTable("Customers");
            Property(g => g.CustomerID).IsRequired().HasDatabaseGeneratedOption(DatabaseGeneratedOption.Identity);
            Property(g => g.CustomerName).IsRequired().HasMaxLength(50);
            Property(g => g.Email).HasMaxLength(100);
            Property(g => g.Location).HasMaxLength(150);
            Property(g => g.Notes).HasMaxLength(1500); 
            Property(g => g.ContractDate); 
            Property(g => g.CustomerType);
            Property(g => g.FlagDeleted);
        }
    }
    
}