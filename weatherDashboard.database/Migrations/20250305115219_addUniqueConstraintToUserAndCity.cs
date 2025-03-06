using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace weatherDashboard.database.Migrations
{
    /// <inheritdoc />
    public partial class addUniqueConstraintToUserAndCity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {


            migrationBuilder.CreateIndex(
                name: "ix_locations_name_user_id",
                table: "locations",
                columns: new[] { "name", "user_id" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "ix_locations_name_user_id",
                table: "locations");


        }
    }
}
