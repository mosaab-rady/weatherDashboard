using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using weatherDashboard.entities;

namespace weatherDashboard.database;

public class PostgresContext : IdentityDbContext<AppUser>
{
    public PostgresContext(DbContextOptions<PostgresContext> options) : base(options)
    {
    }
    protected PostgresContext()
    {
    }


    public DbSet<Location> Locations { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {

        base.OnModelCreating(modelBuilder);

        modelBuilder.HasPostgresExtension("uuid-ossp");


        modelBuilder.Entity<Location>(entity =>
                {
                    entity.Property(e => e.Id)
                    .HasDefaultValueSql("uuid_generate_v4()");


                    entity.HasIndex(e => e.UserId);

                    entity.HasIndex(l => new { l.Name, l.UserId }).IsUnique();
                });



    }
}