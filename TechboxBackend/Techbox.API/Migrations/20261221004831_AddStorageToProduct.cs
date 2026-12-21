using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Techbox.API.Migrations
{
    /// <inheritdoc />
    public partial class AddStorageToProduct : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Storage",
                table: "Products",
                type: "text",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Storage",
                table: "Products");
        }
    }
}
